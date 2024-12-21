import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;


export const homeApi = createApi({
  reducerPath: "homeApi",
  baseQuery: fetchBaseQuery({
    baseUrl: baseURl || "https://api.epicred.in/api/v1",
  }),
  endpoints: (builder) => ({
    getAllTestimonials: builder.query({
      query: () => ({
        method: "get",
        url: "/testimonial/get-all-testimonail",
      }),
    }),
    contactForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/contact-form",
        body,
      }),
    }),
    getFaqs: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/faq/get-faq",
        body,
      }),
    }),
    getAllServicesApplication: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-services",
      }),
      transformResponse: (response: any) => response.data,
    }),
    getAllContactForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-contact-form",
      }),
      transformResponse: (response: any) => response.data,
    }),
    getAllLoanApplication: builder.query({
      query: () => ({
        method: "get",
        url: "/loan/get-all-loan-application",
      }),
      transformResponse: (response: any) => response.data,
    }),
  }),
});

export const {
  useGetAllTestimonialsQuery,
  useContactFormMutation,
  useGetFaqsMutation,
  useGetAllServicesApplicationQuery,
  useGetAllContactFormQuery,
  useGetAllLoanApplicationQuery,
  useLazyGetAllContactFormQuery,
  useLazyGetAllLoanApplicationQuery,
  useLazyGetAllServicesApplicationQuery,
} = homeApi;
