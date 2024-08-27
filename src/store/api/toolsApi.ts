import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const toolsApi = createApi({
    reducerPath: "toolsApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
    }),
    endpoints: (builder) => ({
        getBankList: builder.query({
            query: () => ({
                method: "get",
                url: "/tools/bank-list",
            }),
        }),
        getBankComparison: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/tools/bank-loan-comparison",
                body,
            }),
        }),
        convertCurrency: builder.query({
            query: ({ from, to, amount }) => ({
                url: "/tools/currency-converter",
                method: "GET",
                params: { from, to, amount },
            }),
        }),
    }),
});

export const { useGetBankListQuery, useGetBankComparisonMutation, useConvertCurrencyQuery, useLazyConvertCurrencyQuery } = toolsApi;
