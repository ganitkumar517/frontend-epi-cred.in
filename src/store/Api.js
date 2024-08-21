"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const EpiCred = createApi({
    reducerPath: "EpiCred",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl,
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

        contactForm: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/contact-form",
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

export const { useLoginMutation, useSignupMutation, useGetBankListQuery, useGetBankComparisonMutation, useContactFormMutation } = EpiCred;
