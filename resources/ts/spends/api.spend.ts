import { api } from "../util/api";
import {
    spend_asset_response,
    spend_request,
    spend_response,
} from "./interface.spend";

export const api_spend = api.injectEndpoints({
    endpoints: (builder) => ({
        getSpends: builder.query<
            { data: spend_response[] },
            { fromDate: string; toDate: string; storeID: string }
        >({
            query: (dto: {
                fromDate: string;
                toDate: string;
                storeID: string;
            }) =>
                dto.storeID.trim().length > 0
                    ? `/spends/${dto.fromDate}/${dto.toDate}/${dto.storeID}`
                    : `/spends/${dto.fromDate}/${dto.toDate}`,
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Spend" as const,
                              id,
                          })),
                          { type: "Spend", id: "SpendList" },
                      ]
                    : [{ type: "Spend", id: "SpendList" }],
        }),
        getAssets: builder.query<
            { data: spend_asset_response },
            { storeID: string }
        >({
            query: (dto: { storeID: string }) =>
                dto.storeID.trim().length > 0
                    ? `/spend_asset/${dto.storeID}`
                    : "spend_asset",
            providesTags: (result) => [{ type: "Spend", id: "SpendList" }],
        }),
        storeSpend: builder.mutation<void, spend_request>({
            query: (spend: spend_request) => ({
                url: "/spend",
                method: "POST",
                body: spend,
            }),
            invalidatesTags: [{ type: "Spend", id: "SpendList" }],
        }),
        deleteSpends: builder.mutation<void, string[]>({
            query: (IDSpends: string[]) => ({
                url: "spends/delete",
                method: "DELETE",
                body: { ids: IDSpends },
            }),
            invalidatesTags: [{ type: "Spend", id: "SpendList" }],
        }),
    }),
});

export const {
    useGetAssetsQuery,
    useGetSpendsQuery,
    useDeleteSpendsMutation,
    useStoreSpendMutation,
} = api_spend;
