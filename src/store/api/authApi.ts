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
        }),
        forgotPassword: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/auth/send-resert-password-link',
                body
            }),
        }),
        createPassword: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/auth/resert-password',
                body
            })
        }),
        verifyPhoneNumber: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/auth/verify-phone',
                body,
            })
        }),
        verifyEmail: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/auth/verify-email',
                body,
            })
        })
    }),
});

export const { useLoginMutation, useSignupMutation, useReferUserMutation, useForgotPasswordMutation, useCreatePasswordMutation, useVerifyEmailMutation, useVerifyPhoneNumberMutation } = authApi;
