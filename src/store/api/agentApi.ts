import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithRefreshTokenAgent } from "../middleware/baseQueryWithRefreshTokenAgent";


export const agentApi = createApi({
    reducerPath: "agentApi",
    baseQuery: baseQueryWithRefreshTokenAgent,
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/admin-login-agent",
                body,
            }),
        }),
        getAllAgentList: builder.query({
            query: () => ({
                method: 'get',
                url: '/auth/get-all-agents',
            }),
        }),
        generateToken: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/auth/generate-token',
                body,
            })
        }),
        editRemarks: builder.mutation({
            query: (body) => ({
                method: 'put',
                url: '/student/edit-student-remarks',
                body,
            })
        })
    }),
});

export const { useLoginMutation, useGetAllAgentListQuery, useGenerateTokenMutation, useEditRemarksMutation } = agentApi;
