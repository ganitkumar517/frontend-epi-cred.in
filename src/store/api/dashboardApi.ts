import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { prepareAuthHeaders } from "../middleware/header";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const dashboardApi = createApi({
    reducerPath: "dashboardApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
        prepareHeaders: prepareAuthHeaders,
    }),
    tagTypes: [
        'userData',
        'document'
    ],
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/login",
                body,
            }),
        }),
        getUserProfileDetail: builder.query({
            query: () => ({
                method: "get",
                url: '/user/get-user-data'
            }),
            transformResponse: (res: any) => res.data,
            providesTags: ['userData'],
        }),
        createPersonalDetail: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/user/create-personal-details',
                body,
            }),
            invalidatesTags: ['userData'],
        }),
        editProfilePic: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/user/update-profile-pic',
                body,
            }),
            invalidatesTags: ['userData'],
        }),
        createAcademicDetail: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/user/create-acadmic-details',
                body,
            }),
            invalidatesTags: ['userData'],
        }),
        getAllDocument: builder.query({
            query: () => ({
                method: 'get',
                url: '/user/get-kyc-document'
            }),
            providesTags: ['document'],
        }),
        uploadDocument: builder.mutation({
            query: (body) => ({
                method: 'post',
                url: '/user/upload-kyc-document',
                body,
            }),
            invalidatesTags: ['document'],
        })
    }),
});

export const { useLoginMutation, useGetUserProfileDetailQuery, useCreatePersonalDetailMutation, useEditProfilePicMutation, useCreateAcademicDetailMutation, useGetAllDocumentQuery, useUploadDocumentMutation } = dashboardApi;
