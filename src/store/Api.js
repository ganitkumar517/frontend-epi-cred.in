"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const EpiCred = createApi({
  reducerPath: "EpiCred",
  baseQuery: fetchBaseQuery({
    // baseUrl: baseURl,
    baseUrl: "https://api.epicred.in/api/v1",
  }),
  endpoints: (builder) => ({
    // auth endpoints
    login: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/auth/login",
        body,
      }),
    }),
    signup: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/auth/signup",
        body,
      }),
    }),

    // contanct form endpoints
    contactForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/contact-form",
        body,
      }),
    }),

    // tools endpoints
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

    // blog endpoints
    createBlog: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/blog/create-blog",
        body,
      }),
    }),
    getAllBlog: builder.query({
      query: () => ({
        method: "get",
        url: "/blog/get-all-blogs",
      }),
    }),
    getBlogById: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/blog/get-blog-id",
        body,
      }),
    }),
    getBlogByTopic: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/blog/get-by-topic",
        body,
      }),
    }),
    getAllTopic: builder.query({
      query: () => ({
        method: "get",
        url: "/blog/get-all-topic",
      }),
    }),
    // for testimonials
    getAllTestimonials: builder.query({
      query: () => ({
        method: "get",
        url: "/testimonial/get-all-testimonail",
      }),
    }),

    getFaqs: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/faq/get-faq",
        body,
      }),
    }),
    convertCurrency: builder.query({
      query: ({ from, to, amount }) => ({
        url: '/tools/currency-converter',
        method: 'GET',
        params: { from, to, amount },
      }),
    }),
  }),
})

export const {
  useLoginMutation,
  useSignupMutation,
  useGetBankListQuery,
  useGetBankComparisonMutation,
  useContactFormMutation,
  useCreateBlogMutation,
  useGetAllBlogQuery,
  useGetBlogByIdMutation,
  useGetBlogByTopicMutation,
  useGetAllTopicQuery,
  useConvertCurrencyQuery,
  useGetFaqsMutation,
  useGetAllTestimonialsQuery,
  useLazyConvertCurrencyQuery
} = EpiCred;
