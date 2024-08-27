import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const blogApi = createApi({
    reducerPath: "blogApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
    }),
    endpoints: (builder) => ({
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
    useCreateBlogMutation,
    useGetAllBlogQuery,
    useGetBlogByIdMutation,
    useGetBlogByTopicMutation,
    useGetAllTopicQuery,
} = blogApi;
