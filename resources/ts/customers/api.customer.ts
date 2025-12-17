import { api } from "../util/api";
import { customer_request, customer_response } from "./interface.customer";

export const api_customer = api.injectEndpoints({
    endpoints: (builder) => ({
        getCustomers: builder.query<{ data: customer_response[] }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/customers/${storeID}`
                    : "/customers",
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Customer" as const,
                              id,
                          })),
                          { type: "Customer", id: "CustomerList" },
                      ]
                    : [{ type: "Customer", id: "CustomerList" }],
        }),
        findCustomer: builder.query<customer_response, string>({
            query: (id) => `customer/${id}`,
            providesTags: (result, error, id) => [{ type: "Customer", id }],
        }),
        storeCustomer: builder.mutation<void, customer_request>({
            query: (customer: customer_request) => ({
                url: "/customer",
                method: "POST",
                body: customer,
            }),
            invalidatesTags: [{ type: "Customer", id: "CustomerList" }],
        }),
        editCustomer: builder.mutation<
            void,
            Pick<customer_response, "id"> & Partial<customer_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `customer/${id}`,
                method: "PATCH",
                body: patch,
            }),
            async onQueryStarted(
                { id, ...patch },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    api.util.updateQueryData(
                        "findCustomer" as never,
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
                { type: "Customer", id },
            ],
        }),
        deleteCustomer: builder.mutation<void, string[]>({
            query: (IDCustomers: string[]) => ({
                url: "customers/delete",
                method: "DELETE",
                body: { ids: IDCustomers },
            }),
            invalidatesTags: [{ type: "Customer", id: "CustomerList" }],
        }),
    }),
});

export const {
    useGetCustomersQuery,
    useDeleteCustomerMutation,
    useStoreCustomerMutation,
    useEditCustomerMutation,
} = api_customer;
