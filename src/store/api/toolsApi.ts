import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { convertForecastWeatherData } from "../middleware/convertForecastWeather";
import { prepareAuthHeaders } from "../middleware/header";
import { baseQueryWithRefreshToken } from "../middleware/baseQueryWithRefreshToken";


export const toolsApi = createApi({
    reducerPath: "toolsApi",
    baseQuery: baseQueryWithRefreshToken,
    tagTypes: [
        'budget-planner',
        'loan-eligibility',
        'tool-contact-form',
    ],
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
        BudgetCalculatorData: builder.query({
            query: (params) => ({
                method: 'get',
                url: '/budget-planner/get-budget-data',
                params,
            }),
            transformResponse: (res: any) => res?.budget,
            providesTags: ['budget-planner'],
        }),
        BudgetCalculatorAddIncome: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/budget-planner/add-income",
                body,
            }),
            invalidatesTags: ['budget-planner']
        }),
        BudgetCalculatorAddExpense: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/budget-planner/add-expense",
                body,
            }),
            invalidatesTags: ['budget-planner']
        }),
        postCheckLoanEligibility: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/tools/check-loan-eligibility',
                body,
            })
        }),
        getCheckLoanEligibilityData: builder.query({
            query: () => ({
                method: 'get',
                url: '/tools/get-check-loan-eligibility-data',
            }),
            transformResponse: (res: any) => res?.data,
        }),
        sopGenerator: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/tools/sop-generate',
                body,
            })
        }),
        scholarshipPredictor: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/tools/scholarship-recomendation',
                body,
            })
        }),
        getToolContactFormData: builder.query({
            query: () => ({
                method: 'get',
                url: '/tools/get-tool-contact-form-data',
            }),
            transformResponse: (res: any) => res?.data,
        }),
        editCheckLoanEligibilityForm: builder.mutation({
            query: (body) => ({
                method: 'put',
                url: '/tools/edit-check-loan-eligibility-form',
                body,
            }),
            invalidatesTags: ['loan-eligibility']
        }),
        editToolContactForm: builder.mutation({
            query: (body) => ({
                method: 'put',
                url: '/tools/edit-tool-contact-form',
                body,
            }),
            invalidatesTags: ['tool-contact-form']
        }),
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
    useBudgetCalculatorDataQuery,
    useBudgetCalculatorAddExpenseMutation,
    useBudgetCalculatorAddIncomeMutation,
    usePostCheckLoanEligibilityMutation,
    useSopGeneratorMutation,
    useScholarshipPredictorMutation,
    useLazyWeatherSearchCityQuery,
    useLazyGetCheckLoanEligibilityDataQuery,
    useLazyGetToolContactFormDataQuery,
    useEditCheckLoanEligibilityFormMutation,
    useEditToolContactFormMutation
} = toolsApi;
