import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { prepareAuthHeaders } from "../middleware/header";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

export const dashboardApi = createApi({
    reducerPath: "dashboardApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
        prepareHeaders: prepareAuthHeaders,
    }),
    endpoints: (builder) => ({
        login: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/auth/login",
                body,
            }),
        }),
        getUserProfileDetail: builder.query({
            query:()=>({
                method: "get",
                url: '/user/get-user-data'
            }),
        })
    }),
});

export const { useLoginMutation, useGetUserProfileDetailQuery } = dashboardApi;
