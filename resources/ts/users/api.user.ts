import { api } from "../util/api";
import { user_request, user_response } from "./interface.user";

export const api_user = api.injectEndpoints({
    endpoints: (builder) => ({
        getUsers: builder.query<{ data: user_response[] }, void>({
            query: () => "/users",
            providesTags: (result) =>
                result?.data
                    ? [
                        ...result.data.map(({ id }: { id: string }) => ({
                            type: "User" as const,
                            id,
                        })),
                        { type: "User", id: "UserList" },
                    ]
                    : [{ type: "User", id: "UserList" }],
        }),
        findUser: builder.query<{ data: user_response }, string>({
            query: (id) => `user/${id}`,
            providesTags: (result, error, id) => [{ type: "User", id }],
        }),
        storeUser: builder.mutation<void, user_request>({
            query: (user: user_request) => ({
                url: "/user",
                method: "POST",
                body: user,
            }),
            invalidatesTags: [{ type: "User", id: "UserList" }],
        }),
        editUser: builder.mutation<
            void,
            Pick<user_response, "id"> & Partial<user_response>
        >({
            query: ({ id, ...patch }) => ({
                url: `user/${id}`,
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
                { type: "User", id },
            ],
        }),
        deleteUsers: builder.mutation<void, string[]>({
            query: (IDUsers: string[]) => ({
                url: "users/delete",
                method: "DELETE",
                body: { ids: IDUsers },
            }),
            invalidatesTags: [{ type: "User", id: "UserList" }],
        }),
    }),
});

export const { useGetUsersQuery, useFindUserQuery, useDeleteUsersMutation, useStoreUserMutation, useEditUserMutation } = api_user;
