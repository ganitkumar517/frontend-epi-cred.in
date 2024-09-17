import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const authApi = createApi({
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
    }),
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/login",
                body,
            }),
        }),
        signup: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/signup",
                body,
            }),
        }),
        referUser: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/refer/refer-new-user',
                body,
            }),
        })
    }),
});

export const { useLoginMutation, useSignupMutation, useReferUserMutation } = authApi;
