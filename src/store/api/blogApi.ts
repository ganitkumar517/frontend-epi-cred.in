import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { baseQueryWithRefreshToken } from "../middleware/baseQueryWithRefreshToken";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const blogApi = createApi({
    reducerPath: "blogApi",
    baseQuery: baseQueryWithRefreshToken,
    tagTypes: [
        'userOverView',
    ],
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
        getBlogByIdForUser: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/blog/get-blog-id-withUser",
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
        getBlogByTag: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/blog/get-by-tag",
                body,
            }),
        }),
        getAllTag: builder.query({
            query: () => ({
                method: "get",
                url: "/blog/get-all-tag",
            }),
        }),
        editBlog: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/blog/edit-blog",
                body,
            }),
        }),
        deleteBlogByUser: builder.mutation({
            query: (blogId) => ({
                method: "DELETE",
                url: `/blog/delete-blog-by-user/${blogId}`,
            }),
        }),
        getBlogsByUser: builder.query({
            query: () => ({
                method: "get",
                url: "/blog/get-blogs-by-user",
            }),
        }),
        getBlogsByWriterName: builder.query({
            query: (params) => ({
                method: "get",
                url: `/blog//get-blogs-by-writer-name`,
                params,
            }),
        }),
        createOverview: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/blog/create-overview",
                body,
            }),
            invalidatesTags: ['userOverView'],
        }),
        editOverview: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/blog/edit-overview",
                body,
            }),
            invalidatesTags: ['userOverView'],
        }),
        getOverviewData: builder.query({
            query: () => ({
                method: "get",
                url: "/blog/get-overview-data",
            }),
            transformResponse: (response: any) => response.data,
            providesTags: ['userOverView'],
        }),
        getOverviewDataById: builder.query({
            query: (params) => ({
                method: "get",
                url: "/blog/get-overview-ById",
                params,
            }),

            transformResponse: (response: any) => response.data,
            providesTags: ['userOverView'],
        }),
    }),
});

export const {
    useCreateBlogMutation,
    useGetAllBlogQuery,
    useGetBlogByIdMutation,
    useGetBlogByTopicMutation,
    useGetAllTopicQuery,
    useEditBlogMutation,
    useDeleteBlogByUserMutation,
    useGetBlogsByUserQuery,
    useCreateOverviewMutation,
    useEditOverviewMutation,
    useGetOverviewDataQuery,
    useGetOverviewDataByIdQuery,
    useGetBlogByIdForUserMutation,
    useGetBlogsByWriterNameQuery,
    useGetBlogByTagMutation,
    useGetAllTagQuery
} = blogApi;
