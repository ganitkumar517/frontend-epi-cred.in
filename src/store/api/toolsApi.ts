import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { convertForecastWeatherData } from "../middleware/convertForecastWeather";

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
        calculateCost: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/tools/cost-of-living-calculator",
                body,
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
        weatherSearchCity: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/weather-city-list',
                params,
            })
        }),
        getWeatherData: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/weather-data',
                params,
            })
        }),
        getWeatherForecastData: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/weather-forecast-data',
                params,
            }),
            transformResponse: (res: any) => convertForecastWeatherData(res?.data || {}),
        }),
        getTimeZoneData: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/tools/time-zone',
                params,
            }),
            transformResponse: (res: any) => res?.data,
        }),
        postCheckLoanEligibility: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/tools/check-loan-eligibility',
                body,
            })
        }),
        sopGenerator: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/tools/sop-generate',
                body,
            })
        })
    }),
});

export const {
    useGetBankListQuery,
    useGetBankComparisonMutation,
    useConvertCurrencyQuery,
    useLazyConvertCurrencyQuery,
    useStudyAbroadCalculatorMutation,
    useStudyAbroadCountriesQuery,
    useStudyAbroadUniversityListQuery,
    useLazyStudyAbroadUniversityListQuery,
    useCalculateCostMutation,
    useGetCitiesQuery,
    useGetCountryQuery,
    useStudyAbroadProgramListMutation,
    useStudyAbroadExaminationQuery,
    useWeatherSearchCityQuery,
    useGetWeatherDataQuery,
    useGetWeatherForecastDataQuery,
    useLazyGetWeatherForecastDataQuery,
    useLazyGetTimeZoneDataQuery,
    usePostCheckLoanEligibilityMutation,
    useSopGeneratorMutation,
} = toolsApi;
