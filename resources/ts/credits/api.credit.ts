import { api } from "../util/api";
import { credit_request, credit_response } from "./interface.credit";

export const api_credit = api.injectEndpoints({
    endpoints: (builder) => ({
        getCredits: builder.query<{ data: credit_response[] }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/credits/${storeID}`
                    : "/credits",
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Credit" as const,
                              id,
                          })),
                          { type: "Credit", id: "CreditList" },
                      ]
                    : [{ type: "Credit", id: "CreditList" }],
        }),
        getTotalCredits: builder.query<{ data: any }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/credits-total/${storeID}`
                    : "/credits-total",
            providesTags: (result) => [{ type: "Credit", id: "CreditList" }],
        }),
        findCredit: builder.query<credit_response, string>({
            query: (id) => `credit/${id}`,
            providesTags: (result, error, id) => [{ type: "Credit", id }],
        }),
        storeCredit: builder.mutation<void, credit_request>({
            query: (credit: credit_request) => ({
                url: "/credit",
                method: "POST",
                body: credit,
            }),
            invalidatesTags: [{ type: "Credit", id: "CreditList" }],
        }),
        editCredit: builder.mutation<
            void,
            Pick<credit_response, "id"> & Partial<credit_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `credit/${id}`,
                method: "PATCH",
                body: patch,
            }),
            async onQueryStarted(
                { id, ...patch },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    api.util.updateQueryData(
                        "findCredit" as never,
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
                { type: "Credit", id },
            ],
        }),
        deleteCredit: builder.mutation<void, string[]>({
            query: (IDCredits: string[]) => ({
                url: "credits/delete",
                method: "DELETE",
                body: { ids: IDCredits },
            }),
            invalidatesTags: [{ type: "Credit", id: "CreditList" }],
        }),
    }),
});

export const {
    useGetCreditsQuery,
    useDeleteCreditMutation,
    useStoreCreditMutation,
    useEditCreditMutation,
    useGetTotalCreditsQuery
} = api_credit;
