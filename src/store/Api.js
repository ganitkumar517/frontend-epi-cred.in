'use client';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const EpiCred = createApi({
    reducerPath: 'EpiCred',
    baseQuery: fetchBaseQuery({
        baseUrl: 'http://localhost:3000/'
    }),
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/login',
                body,
            }),
        }),
    }),
});

export const {
    useLoginMutation
} = EpiCred;
