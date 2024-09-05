"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const EpiCred = createApi({
    reducerPath: "EpiCred",
    baseQuery: fetchBaseQuery({
        baseUrl: "http://api.epicred.in:4000/api/v1",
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
        calculateCost: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/tools/cost-of-living-calculator",
                body,
            }),
        }),

        convertCurrency: builder.query({
            query: (params) => ({
                method: "get",
                url: "/tools/currency-converter",
                params,
            }),
        }),

        getCountry: builder.query({
            query: (body) => ({
                method: "get",
                url: "/tools/cost-of-living-countries",
            }),
        }),
        getCities: builder.query({
            query: (params) => ({
                method: "get",
                url: "/tools/cost-of-living-cities",
                params,
            }),
        }),
        studyAbroadExamination: builder.query({
            query: () => ({
                method: "get",
                url: "/tools/study-abroad-examination",
            }),
        }),
        studyAbroadCountries: builder.query({
            query: (body) => ({
                method: "get",
                url: "/tools/cost-of-living-countries",
            }),
        }),
        studyAbroadUniversityList: builder.query({
            query: (params) => ({
                method: "get",
                url: "/tools/study-abroad-universities",
                params,
            }),
        }),
        studyAbroadCalculator: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/tools/study-abroad-calculator",
                body,
            }),
        }),
        studyAbroadProgramList: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/tools/study-abroad-programs",
                body,
            }),
        }),

        contactForm: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/contact-form/",
                body,
            }),
        }),
    }),
});

export const {
    useLoginMutation,
    useStudyAbroadCalculatorMutation,
    useStudyAbroadCountriesQuery,
    useStudyAbroadUniversityListQuery,
    useLazyStudyAbroadUniversityListQuery,
    useSignupMutation,
    useContactFormMutation,
    useCalculateCostMutation,
    useConvertCurrencyQuery,
    useGetCitiesQuery,
    useGetCountryQuery,
    useStudyAbroadProgramListMutation,
    useStudyAbroadExaminationQuery,
} = EpiCred;
