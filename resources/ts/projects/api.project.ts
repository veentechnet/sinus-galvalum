import { api } from "../util/api";
import {
    project_expense_request,
    project_expense_response,
    project_request,
    project_response,
} from "./interface.project";

export const api_prpject = api.injectEndpoints({
    endpoints: (builder) => ({
        getProjects: builder.query<{ data: project_response[] }, string>({
            query: (storeID: string) =>
                storeID.trim().length > 0
                    ? `/projects/${storeID}`
                    : "/projects",
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "Project" as const,
                              id,
                          })),
                          { type: "Project", id: "ProjectList" },
                      ]
                    : [{ type: "Project", id: "ProjectList" }],
        }),
        findProject: builder.query<project_response, string>({
            query: (id) => `project/${id}`,
            providesTags: (result, error, id) => [{ type: "Project", id }],
        }),
        storeProject: builder.mutation<void, project_request>({
            query: (project: project_request) => ({
                url: "/project",
                method: "POST",
                body: project,
            }),
            invalidatesTags: [{ type: "Project", id: "ProjectList" }],
        }),
        editProject: builder.mutation<
            void,
            Pick<project_response, "id"> & Partial<project_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `project/${id}`,
                method: "PATCH",
                body: patch,
            }),
            async onQueryStarted(
                { id, ...patch },
                { dispatch, queryFulfilled }
            ) {
                const patchResult = dispatch(
                    api.util.updateQueryData(
                        "findProject" as never,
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
                { type: "Project", id },
            ],
        }),
        deleteProjects: builder.mutation<void, string[]>({
            query: (IDProjects: string[]) => ({
                url: "projects/delete",
                method: "DELETE",
                body: { ids: IDProjects },
            }),
            invalidatesTags: [{ type: "Project", id: "ProjectList" }],
        }),
        getProjectExpenses: builder.query<
            { data: project_expense_response[] },
            string
        >({
            query: (projectID: string) => `/project/${projectID}/expenses`,
            providesTags: (result) =>
                result?.data
                    ? [
                          ...result.data.map(({ id }: { id: string }) => ({
                              type: "ProjectExpense" as const,
                              id,
                          })),
                          { type: "ProjectExpense", id: "ProjectExpenseList" },
                      ]
                    : [{ type: "ProjectExpense", id: "ProjectExpenseList" }],
        }),
        getProjectExpensesTotal: builder.query<
            { data: any },
            string
        >({
            query: (projectID: string) => `/project/${projectID}/expenses-total`,
            providesTags: (result) => [{ type: "ProjectExpense", id: "ProjectExpenseList" }],
        }),
        storeProjectExpense: builder.mutation<void, project_expense_request>({
            query: (expense: project_expense_request) => ({
                url: "/project/expense",
                method: "POST",
                body: expense,
            }),
            invalidatesTags: [
                { type: "ProjectExpense", id: "ProjectExpenseList" },
            ],
        }),
        deleteProjectExpense: builder.mutation<void, string>({
            query: (IDExpense: string) => ({
                url: `project/${IDExpense}/delete`,
                method: "DELETE",
            }),
            invalidatesTags: [{ type: "ProjectExpense", id: "ProjectExpenseList" }],
        }),
    }),
});

export const {
    useGetProjectsQuery,
    useDeleteProjectsMutation,
    useStoreProjectMutation,
    useEditProjectMutation,
    useGetProjectExpensesQuery,
    useStoreProjectExpenseMutation,
    useDeleteProjectExpenseMutation,
    useGetProjectExpensesTotalQuery
} = api_prpject;
