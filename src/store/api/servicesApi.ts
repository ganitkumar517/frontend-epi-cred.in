import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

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

    }),
});

export const { useApplyServicesMutation, useAddBankDataMutation, useAddCountryDataMutation, useAddScholarshipMutation, useApplyUnverifiedServicesMutation } = servicesApi;
