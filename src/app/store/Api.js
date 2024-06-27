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
        getCountry: builder.query({
            query: (body) => ({
                method: 'get',
                url: '/cost-of-living-countries',
            }),
        }),
        getCities: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/cost-of-living-cities',
                params,
            }),
        }),
        calculateCost: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/cost-of-living-calculator',
                body,
            }),
        }),
        convertCurrency: builder.query({
            query : (params) =>({
                method : 'get',
                url : "/currency-converter",
                params
            }),
        })
    }),
});

export const {
    useLoginMutation,
    useGetCountryQuery,
    useGetCitiesQuery,
    useCalculateCostMutation,
    useConvertCurrencyQuery
} = EpiCred;
