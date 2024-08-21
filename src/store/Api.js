"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const EpiCred = createApi({
    reducerPath: "EpiCred",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://localhost:4000/api/v1",
    }),
    endpoints: (builder) => ({
        // for login
        login: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/login",
                body,
            }),
        }),

        // for signup
        signup: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/signup",
                body,
            }),
        }),
        getBankList: builder.query({
            query: () => ({
                method: 'get',
                url: '/tools/bank-list',
            })
        }),
        getBankComparison: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: "/tools/bank-loan-comparison",
                body,
            }),
        }),
    }),
});

export const { useLoginMutation, useSignupMutation, useGetBankListQuery, useGetBankComparisonMutation } = EpiCred;
