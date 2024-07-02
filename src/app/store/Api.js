'use client';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const EpiCred = createApi({
    reducerPath: 'EpiCred',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:5000/'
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
                url: "/currency-converter",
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
} = EpiCred;
