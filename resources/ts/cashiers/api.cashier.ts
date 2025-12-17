import { api } from "../util/api";
import { cashier_request, cashier_response } from "./interface.cashier";

export const api_cashier = api.injectEndpoints({
    endpoints: (builder) => ({
        getCashiers: builder.query<{ data: cashier_response[] }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/cashiers/${storeID}`
                    : "/cashiers",
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Cashier" as const,
                              id,
                          })),
                          { type: "Cashier", id: "CashierList" },
                      ]
                    : [{ type: "Cashier", id: "CashierList" }],
        }),
        findCashier: builder.query<cashier_response, string>({
            query: (id) => `cashier/${id}`,
            providesTags: (result, error, id) => [{ type: "Cashier", id }],
        }),
        storeCashier: builder.mutation<void, cashier_request>({
            query: (cashier: cashier_request) => ({
                url: "/cashier",
                method: "POST",
                body: cashier,
            }),
            invalidatesTags: [{ type: "Cashier", id: "CashierList" }],
        }),
        editCashier: builder.mutation<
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
        deleteCashier: builder.mutation<void, string[]>({
            query: (IDCashiers: string[]) => ({
                url: "cashiers/delete",
                method: "DELETE",
                body: { ids: IDCashiers },
            }),
            invalidatesTags: [{ type: "Cashier", id: "CashierList" }],
        }),
    }),
});

export const {
    useGetCashiersQuery,
    useDeleteCashierMutation,
    useStoreCashierMutation,
    useEditCashierMutation,
} = api_cashier;
