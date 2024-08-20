"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const EpiCred = createApi({
  reducerPath: "EpiCred",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://api.epicred.in:4000/api/v1",
  }),
  endpoints: (builder) => ({
    // for login
    login: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/auth/login",
        body,
      }),
    }),

    // for signup
    signup: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/auth/signup",
        body,
      }),
    }),
    contactForm: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/form/contact-form/",
        body,
      })
    }),

    // for testimonials
    getAllTestimonials: builder.query({
      query: () => ({
        method: "get",
        url: "/testimonial/get-all-testimonail",
      }),
    }),

    // for signup
    getFaqs: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/faq/get-faq",
        body,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useSignupMutation,
  useGetAllTestimonialsQuery,
  useGetFaqsMutation,
  useContactFormMutation,
} = EpiCred;
