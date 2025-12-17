import { api } from "../util/api";
import { product_flow_response, product_request, product_response } from "./interface.product";

export const api_product = api.injectEndpoints({
    endpoints: (builder) => ({
        get: builder.query<{ data: product_response[] }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/products/${storeID}`
                    : "/products",
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Product" as const,
                              id,
                          })),
                          { type: "Product", id: "ProductList" },
                      ]
                    : [{ type: "Product", id: "ProductList" }],
        }),
        find: builder.query<product_response, string>({
            query: (id) => `product/${id}`,
            providesTags: (result, error, id) => [{ type: "Product", id }],
        }),
        store: builder.mutation<void, product_request>({
            query: (product: product_request) => ({
                url: "/product",
                method: "POST",
                body: product,
            }),
            invalidatesTags: [{ type: "Product", id: "ProductList" }],
        }),
        edit: builder.mutation<
            void,
            Pick<product_response, "id"> & Partial<product_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `product/${id}`,
                method: "PATCH",
                body: patch,
            }),
            async onQueryStarted(
                { id, ...patch },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    api.util.updateQueryData(
                        "find" as never,
                        id as never,
                        (draft) => {
                            Object.assign(draft, patch);
                        }
                    )
                );
                try {
                    await queryFulfilled;
                } catch {
                    patchResult.undo();
                }
            },
            invalidatesTags: (result, error, { id }) => [
                { type: "Product", id },
            ],
        }),
        delete: builder.mutation<void, string[]>({
            query: (IDProducts: string[]) => ({
                url: "products/delete",
                method: "DELETE",
                body: { ids: IDProducts },
            }),
            invalidatesTags: [{ type: "Product", id: "ProductList" }],
        }),
        getFlow: builder.query<
            { data: product_flow_response[] },
            { fromDate: string; toDate: string; storeID: string }
        >({
            query: (dto: {
                fromDate: string;
                toDate: string;
                storeID: string;
            }) =>
                dto.storeID.trim().length > 0
                    ? `/products_flow/${dto.fromDate}/${dto.toDate}/${dto.storeID}`
                    : `/products_flow/${dto.fromDate}/${dto.toDate}`,
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Product" as const,
                              id,
                          })),
                          { type: "Product", id: "ProductList" },
                      ]
                    : [{ type: "Product", id: "ProductList" }],
        }),
    }),
});

export const { useGetQuery, useDeleteMutation, useStoreMutation, useEditMutation, useGetFlowQuery } = api_product;
