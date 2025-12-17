import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";

import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const token: HTMLMetaElement | null = document.head.querySelector(
    'meta[name="csrf-token"]'
);

export const api = createApi({
    reducerPath: "api",
    refetchOnMountOrArgChange: 1,
    baseQuery: fetchBaseQuery({
        baseUrl: "/admin",
        prepareHeaders: (headers) => {
            headers.set("Content-Type", "application/json");
            headers.set(
                "X-CSRF-TOKEN",
                token instanceof HTMLMetaElement ? token.content : ""
            );
        },
    }),
    tagTypes: [
        "Product",
        "Store",
        "Project",
        "ProjectExpense",
        "User",
        "Cashier",
        "Customer",
        "Credit",
        "Transaction",
        "Spend",
        "DailyChart",
        "MonthlyChart",
        "YearlyChart",
        "Resume",
    ],
    endpoints: (builder) => ({}),
});

export const api_staff = createApi({
    reducerPath: "api_staff",
    refetchOnMountOrArgChange: 1,
    baseQuery: fetchBaseQuery({
        baseUrl: "/staff",
        prepareHeaders: (headers) => {
            headers.set("Content-Type", "application/json");
            headers.set(
                "X-CSRF-TOKEN",
                token instanceof HTMLMetaElement ? token.content : ""
            );
        },
    }),
    tagTypes: ["Cart", "Customer", "Cashier", "SubTotal"],
    endpoints: (builder) => ({}),
});

export const ConfirmModal = withReactContent(Swal);
