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
        studyAbroadProgramList: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/study-abroad-programs',
                body,
            })
        }),
        studyAbroadCountries: builder.query({
            query: (params) => ({
                method: 'get',
                url: 'study-abroad-countries',
                url: '/tools/study-abroad-countries',
                params,
            })
        }),
        studyAbroadUniversityList: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/study-abroad-universities',
                url: '/tools/study-abroad-universities',
                params,
            })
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
                method: 'post',
                url: '/cost-of-living-calculator',
                url: '/tools/cost-of-living-calculator',
                body,
            }),
        }),

        convertCurrency: builder.query({
            query: (params) => ({
                method: 'get',
                url: "/currency-converter",
                url: "/tools/currency-converter",
                params
            }),
        }), 

        getCountry: builder.query({
            query: (body) => ({
                method: 'get',
                url: '/cost-of-living-countries',
                url: '/tools/cost-of-living-countries',
            }),
        }),
        getCities: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/cost-of-living-cities',
                url: '/tools/cost-of-living-cities',
                params,
            }),
        }),
        studyAbroadExamination: builder.query({
            query: () => ({
                method: 'get',
                url: "/study-abroad-examination",
            }),
        }),
        studyAbroadCountries: builder.query({
            query: (params) => ({
                method: 'get',
                url: 'study-abroad-countries',
                params,
            })
        }),
        studyAbroadUniversityList: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/study-abroad-universities',
                params,
            })
        }),
        studyAbroadCalculator: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/study-abroad-calculator',
                body,
            })
        }),
        contactForm: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/contact-form/",
                body,
            })
        })
    }),
});

export const { useLoginMutation,useStudyAbroadCalculatorMutation, useStudyAbroadCountriesQuery, useStudyAbroadUniversityListQuery, useSignupMutation, useContactFormMutation, useCalculateCostMutation, useConvertCurrencyQuery, useGetCitiesQuery, useGetCountryQuery, useStudyAbroadProgramListMutation, useStudyAbroadExaminationQuery } = EpiCred;
