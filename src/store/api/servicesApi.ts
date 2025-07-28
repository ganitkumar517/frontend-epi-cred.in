import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { get } from "http";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;


export const servicesApi = createApi({
    reducerPath: "servicesApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
    }),
    endpoints: (builder) => ({
        applyServices: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/apply-services",
                body,
            }),
        }),
        applyUnverifiedServices: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/unverified-service-form",
                body,
            }),
        }),
        addCountryData: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/services/add-country-page-data",
                body,
            }),
        }),
        addBankData: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/services/add-bank-page-data",
                body,
            }),
        }),
        addScholarship: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/services/add-scholarships",
                body,
            }),
        }),
        applyLoanTerms: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/create-loan-terms-contact-form",
                body,
            }),
        }),
        applyUnverifiedLoanTerms: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/unverified-loan-terms-contact-form",
                body,
            }),
        }),
        editLoanTerms: builder.mutation({
            query: (body) => ({
                method: "put",
                url: "/form/edit-loan-terms-contact-form",
                body,
            }),
        }),
        editUnverifiedLoanTerms: builder.mutation({
            query: (body) => ({
                method: "put",
                url: "/form/edit-unverified-loan-terms-contact-form",
                body,
            }),
        }),
        getAllLoanTerms: builder.query({
            query: () => ({
                method: 'get',
                url: '/form/get-all-loan-terms-contact-form'
            }),
            transformResponse: (response: any) => response.data,
        }),
        getAllUnverifiedLoanTerms: builder.query({
            query: () => ({
                method: 'get',
                url: '/form/get-all-unverified-loan-terms-contact-form'
            }),
            transformResponse: (response: any) => response.data,
        })
    }),
});

export const { useApplyServicesMutation, useAddBankDataMutation, useAddCountryDataMutation, useAddScholarshipMutation, useApplyUnverifiedServicesMutation, useApplyLoanTermsMutation, useApplyUnverifiedLoanTermsMutation, useEditLoanTermsMutation, useEditUnverifiedLoanTermsMutation, useGetAllLoanTermsQuery, useGetAllUnverifiedLoanTermsQuery, useLazyGetAllLoanTermsQuery, useLazyGetAllUnverifiedLoanTermsQuery } = servicesApi;
