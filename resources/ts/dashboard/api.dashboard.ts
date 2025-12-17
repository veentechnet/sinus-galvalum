import { api } from "../util/api";
import { chart_response, resume_response } from "./interface.dashboard";

export const api_dashboard = api.injectEndpoints({
    endpoints: (builder) => ({
        getResume: builder.query<{ data: resume_response }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/dashboard/resume/${storeID}`
                    : "/dashboard/resume",
            providesTags: (result) => [{ type: "Resume", id: "ResumeList" }],
        }),
        getDailyChart: builder.query<
            { data: chart_response[] },
            { selectedDate: string, storeID: string }
        >({
            query: (dto: {
                selectedDate: string;
                storeID: string;
            }) =>
                dto.storeID.trim().length > 0
                    ? `/dashboard/daily/${dto.selectedDate}/${dto.storeID}`
                    : `/dashboard/daily/${dto.selectedDate}`,
            providesTags: (result) => [{ type: "DailyChart", id: "DailyChartList" }],
        }),
        getMonthlyChart: builder.query<
            { data: chart_response[] },
            { selectedMonth: string, storeID: string }
        >({
            query: (dto: {
                selectedMonth: string;
                storeID: string;
            }) =>
                dto.storeID.trim().length > 0
                    ? `/dashboard/monthly/${dto.selectedMonth}/${dto.storeID}`
                    : `/dashboard/monthly/${dto.selectedMonth}`,
            providesTags: (result) => [{ type: "MonthlyChart", id: "MonthlyChartList" }],
        }),
        getYearlyChart: builder.query<
            { data: chart_response[] }, string
        >({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/dashboard/yearly/${storeID}`
                    : `/dashboard/yearly`,
            providesTags: (result) => [{ type: "YearlyChart", id: "YearlyChartList" }],
        })
    }),
});

export const {
    useGetDailyChartQuery,
    useGetMonthlyChartQuery,
    useGetYearlyChartQuery,
    useGetResumeQuery,
} = api_dashboard;
