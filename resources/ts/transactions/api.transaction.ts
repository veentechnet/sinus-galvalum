import { cashier_response } from "../cashiers/interface.cashier";
import {
    customer_request,
    customer_response,
} from "../customers/interface.customer";
import { product_response } from "../products/interface.product";
import { api, api_staff } from "../util/api";
import {
    cart_request,
    cart_response,
    transaction_detail_response,
    transaction_request,
    transaction_response,
} from "./interface.transaction";

export const api_transaction = api.injectEndpoints({
    endpoints: (builder) => ({
        getTransactions: builder.query<
            { data: transaction_response[] },
            { fromDate: string; toDate: string; storeID: string }
        >({
            query: (dto: {
                fromDate: string;
                toDate: string;
                storeID: string;
            }) =>
                dto.storeID.trim().length > 0
                    ? `/transactions/${dto.fromDate}/${dto.toDate}/${dto.storeID}`
                    : `/transactions/${dto.fromDate}/${dto.toDate}`,
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Transaction" as const,
                              id,
                          })),
                          { type: "Transaction", id: "TransactionList" },
                      ]
                    : [{ type: "Transaction", id: "TransactionList" }],
        }),
        findTransaction: builder.query<
            { data: transaction_detail_response[] },
            string
        >({
            query: (id) => `transactions_detail/${id}`,
            providesTags: (result, error, id) => [{ type: "Transaction", id }],
        }),
        deleteTransaction: builder.mutation<void, string>({
            query: (ID: string) => ({
                url: `transactions_retur/${ID}`,
                method: "DELETE",
            }),
            invalidatesTags: [{ type: "Transaction", id: "TransactionList" }],
        }),
    }),
});

export const {
    useGetTransactionsQuery,
    useFindTransactionQuery,
    useDeleteTransactionMutation,
    usePrefetch,
} = api_transaction;

export const api_cashier = api_staff.injectEndpoints({
    endpoints: (builder) => ({
        getProductCashier: builder.query<{ data: product_response[] }, void>({
            query: () => `/products`,
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Cart" as const,
                              id,
                          })),
                          { type: "Cart", id: "CartList" },
                      ]
                    : [{ type: "Cart", id: "CartList" }],
        }),
        getCartCashier: builder.query<{ data: cart_response[] }, void>({
            query: () => `/cart`,
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Cart" as const,
                              id,
                          })),
                          { type: "Cart", id: "CartList" },
                      ]
                    : [{ type: "Cart", id: "CartList" }],
        }),
        findCart: builder.query<cart_response, string>({
            query: (id) => `cart/${id}`,
            providesTags: (result, error, id) => [{ type: "Cart", id }],
        }),
        addToCart: builder.mutation<void, cart_request>({
            query: (cart: cart_request) => ({
                url: "/cart",
                method: "POST",
                body: cart,
            }),
            invalidatesTags: [{ type: "Cart", id: "CartList" }],
        }),
        editItem: builder.mutation<
            void,
            Pick<cart_response, "id"> & Partial<cart_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `cart/edit/${id}`,
                method: "PATCH",
                body: patch,
            }),
            invalidatesTags: [{ type: "Cart", id: "CartList" }],
        }),
        removeItem: builder.mutation<void, string>({
            query: (IDCart: string) => ({
                url: `/cart/delete/${IDCart}`,
                method: "DELETE",
            }),
            invalidatesTags: [{ type: "Cart", id: "CartList" }],
        }),
        getCustomers: builder.query<{ data: customer_response[] }, void>({
            query: () => "/customers",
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
        storeCustomer: builder.mutation<void, customer_request>({
            query: (customer: customer_request) => ({
                url: "/customer",
                method: "POST",
                body: customer,
            }),
            invalidatesTags: [{ type: "Customer", id: "CustomerList" }],
        }),
        getSubTotal: builder.query<{ data: any }, void>({
            query: () => "/cartsubtotal",
            providesTags: (result) => [{ type: "Cart", id: "CartList" }],
        }),
        addTransaction: builder.mutation<{ data: number }, transaction_request>(
            {
                query: (transaction: transaction_request) => ({
                    url: "/transaction",
                    method: "POST",
                    body: transaction,
                }),
                invalidatesTags: [{ type: "Cart", id: "CartList" }],
            }
        ),
        findCashier: builder.query<{ data: cashier_response }, string>({
            query: (id) => `cashier/${id}`,
            providesTags: (result, error, id) => [{ type: "Cashier", id }],
        }),
        editProfile: builder.mutation<
            void,
            Pick<cashier_response, "id"> & Partial<cashier_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `cashier/${id}`,
                method: "PATCH",
                body: patch,
            }),
            async onQueryStarted(
                { id, ...patch },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    api.util.updateQueryData(
                        "findCashier" as never,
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
                { type: "Cashier", id },
            ],
        }),
    }),
});

export const {
    useGetProductCashierQuery,
    useGetCartCashierQuery,
    useAddToCartMutation,
    useEditItemMutation,
    useRemoveItemMutation,
    useGetCustomersQuery,
    useAddTransactionMutation,
    useFindCashierQuery,
    useEditProfileMutation,
    useGetSubTotalQuery,
    useStoreCustomerMutation,
} = api_cashier;
