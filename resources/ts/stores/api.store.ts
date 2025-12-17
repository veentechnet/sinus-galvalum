import { api } from "../util/api";
import { store_request, store_response } from "./interface.store";

export const api_store = api.injectEndpoints({
    endpoints: (builder) => ({
        getStores: builder.query<{ data: store_response[] }, void>({
            query: () => "/stores",
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Store" as const,
                              id,
                          })),
                          { type: "Store", id: "StoreList" },
                      ]
                    : [{ type: "Store", id: "StoreList" }],
        }),
        findStore: builder.query<store_response, string>({
            query: (id) => `store/${id}`,
            providesTags: (result, error, id) => [{ type: "Store", id }],
        }),
        storeStore: builder.mutation<void, store_request>({
            query: (store: store_request) => ({
                url: "/store",
                method: "POST",
                body: store,
            }),
            invalidatesTags: [{ type: "Store", id: "StoreList" }],
        }),
        editStore: builder.mutation<
            void,
            Pick<store_response, "id"> & Partial<store_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `store/${id}`,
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
            invalidatesTags: (result, error, { id }) => [{ type: "Store", id }],
        }),
        deleteStore: builder.mutation<void, string[]>({
            query: (IDStores: string[]) => ({
                url: "stores/delete",
                method: "DELETE",
                body: { ids: IDStores },
            }),
            invalidatesTags: [{ type: "Store", id: "StoreList" }],
        }),
    }),
});

export const { useGetStoresQuery, useStoreStoreMutation, useDeleteStoreMutation, useEditStoreMutation } = api_store;
