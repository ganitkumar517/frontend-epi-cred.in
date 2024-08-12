'use client';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const EpiCred = createApi({
    reducerPath: 'EpiCred',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:4000/api/v1'
    }),
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/login',
                body,
            }),
        }),
        studyAbroadCountries: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/study-abroad-countries',
                params,
            })
        }),
        studyAbroadUniversityList: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/study-abroad-universities',
                params,
            })
        }),
        studyAbroadProgramList: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/study-abroad-programs',
                body,
            })
        }),
        convertCurrency: builder.query({
            query: (params) => ({
                method: 'get',
                url: "/tools/currency-converter",
                params
            }),
        }),
        studyAbroadCalculator: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/study-abroad-calculator',
                body,
            })
        }),
        studyAbroadExamination: builder.query({
            query: () => ({
                method: 'get',
                url: "/study-abroad-examination",
            }),
        }),
        getCountry: builder.query({
            query: (body) => ({
                method: 'get',
                url: '/tools/cost-of-living-countries',
            }),
        }),
        getCities: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/cost-of-living-cities',
                params,
            }),
        }),
        calculateCost: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/tools/cost-of-living-calculator',
                body,
            }),
        }),
    }),
});

export const {
    useLoginMutation,
    useStudyAbroadCountriesQuery,
    useStudyAbroadUniversityListQuery,
    useStudyAbroadProgramListMutation,
    useConvertCurrencyQuery,
    useStudyAbroadCalculatorMutation,
    useStudyAbroadExaminationQuery,
    useGetCountryQuery,
    useGetCitiesQuery,
    useCalculateCostMutation,
} = EpiCred;
