"use client";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const EpiCred = createApi({
  reducerPath: "EpiCred",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://api.epicred.in:4000/api/v1",
  }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (body) => ({
        method: "post",
        url: "/login",
        body,
      }),
    }),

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
  }),
});

export const {
  useLoginMutation,
  useCreateBlogMutation,
  useGetAllBlogQuery,
  useGetBlogByIdMutation,
  useGetBlogByTopicMutation,
  useGetAllTopicQuery,
} = EpiCred;
