import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const homeApi = createApi({
  reducerPath: "homeApi",
  baseQuery: fetchBaseQuery({
    baseUrl: baseURl || "https://api.epicred.in/api/v1",
  }),
  tagTypes: [
    'services',
    'loan-details',
    'contact-form',
    'ads-form',
    'bank-contact-form',
    // 'unverified-contact-form'
  ],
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
    unverifiedContactForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/unverified-contact-form",
        body,
      }),
      // invalidatesTags: ['unverified-contact-form'],
    }),
    createUnverifiedAdsForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/create-unverified-ads-page-form",
        body,
      }),
    }),
    createAdsForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/create-ads-page-form",
        body,
      }),
    }),
    bankContactUnVerifyCreateForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/unverified-bank-contact-form",
        body,
      }),
    }),
    bankContactCreateForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/create-bank-contact-form",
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
    createCareer: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/career/create-career",
        body,
      }),
    }),
    SubmitApplication: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/career/submit-application",
        body,
      }),
    }),
    getAllJobs: builder.query({
      query: () => ({
        method: "get",
        url: "/career/get-all-jobs",
      }),
    }),
    getJobsById: builder.query({
      query: (params) => ({
        method: "get",
        url: "/career/get-job-detailbyid",
        params,
      }),
    }),

    getAllServicesApplication: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-services",
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['services']
    }),
    getAllServicesUnverifiedApplication: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-unverified-services",
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['services']
    }),
    getAllContactForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-contact-form",
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['contact-form']
    }),
    getAllUnverifiedContactForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-unverified-contact-form",
      }),
      transformResponse: (response: any) => response.data,
    }),
    getAllLoanApplication: builder.query({
      query: () => ({
        method: "get",
        url: "/loan/get-all-loan-application",
      }),
      transformResponse: (response: any) => response.data,
      providesTags: ['loan-details']
    }),
    editService: builder.mutation({
      query: (body) => ({
        method: "put",
        url: "/form/edit-service-form",
        body,
      }),
      invalidatesTags: ['services']
    }),
    editContact: builder.mutation({
      query: (body) => ({
        method: "put",
        url: "/form/edit-contact-form",
        body,
      }),
      invalidatesTags: ['contact-form']
    }),
    editLoanApplication: builder.mutation({
      query: (body) => ({
        method: 'put',
        url: '/loan/edit-submit-loan-application',
        body,
      }),
      invalidatesTags: ['loan-details']
    }),
    editUnverifiedForm: builder.mutation({
      query: (body) => ({
        method: 'put',
        url: '/form/edit-unverified-form',
        body,
      }),
      invalidatesTags: ['contact-form']
    }),
    editNewAdsForm: builder.mutation({
      query: (body) => ({
        method: 'put',
        url: '/form/edit-new-ads-form',
        body,
      }),
      invalidatesTags: ['ads-form']
    }),
    editUnverifiedNewAdsForm: builder.mutation({
      query: (body) => ({
        method: 'put',
        url: '/form/edit-unverified-new-ads-form',
        body,
      }),
      invalidatesTags: ['ads-form']
    }),
    editBankContactForm: builder.mutation({
      query: (body) => ({
        method: 'put',
        url: '/form/edit-bank-contact-form',
        body,
      }),
      invalidatesTags: ['bank-contact-form']
    }),
    editUnverifiedBankContactForm: builder.mutation({
      query: (body) => ({
        method: 'put',
        url: '/form/edit-unverified-bank-contact-form',
        body,
      }),
      invalidatesTags: ['bank-contact-form']
    }),
    getAllAdsForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-ads-page",
      }),
      transformResponse: (response: any) => response.data,
      // providesTags: ['contact-form']
    }),
    getAllUnverifiedAdsForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-unverified-ads-page",
      }),
      transformResponse: (response: any) => response.data,
      // providesTags: ['unverified-contact-form']
    }),
    getAllBankContactForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-bank-contact-form",
      }),
      transformResponse: (response: any) => response.data,
      // providesTags: ['contact-form']
    }),
    getAllUnverifiedBankContactForm: builder.query({
      query: () => ({
        method: "get",
        url: "/form/get-all-unverified-bank-contact-form",
      }),
      transformResponse: (response: any) => response.data,
      // providesTags: ['unverified-contact-form']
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
  useLazyGetAllServicesUnverifiedApplicationQuery,
  useGetAllJobsQuery,
  useSubmitApplicationMutation,
  useCreateCareerMutation,
  useGetJobsByIdQuery,
  useEditContactMutation,
  useEditServiceMutation,
  useEditLoanApplicationMutation,
  useEditUnverifiedFormMutation,
  useEditNewAdsFormMutation,
  useEditUnverifiedNewAdsFormMutation,
  useEditBankContactFormMutation,
  useEditUnverifiedBankContactFormMutation,
  useUnverifiedContactFormMutation,
  useLazyGetAllUnverifiedContactFormQuery,
  useGetAllUnverifiedContactFormQuery,
  useCreateAdsFormMutation,
  useCreateUnverifiedAdsFormMutation,
  useBankContactCreateFormMutation,
  useBankContactUnVerifyCreateFormMutation,
  useLazyGetAllAdsFormQuery,
  useLazyGetAllUnverifiedAdsFormQuery,
  useLazyGetAllBankContactFormQuery,
  useLazyGetAllUnverifiedBankContactFormQuery,
} = homeApi;
