import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;


export const servicesApi = createApi({
    reducerPath: "servicesApi",
    baseQuery: fetchBaseQuery({
        baseUrl: baseURl || "https://api.epicred.in/api/v1",
    }),
    endpoints: (builder) => ({
        applyServices: builder.mutation({
            query: (body) => ({
                method: "post",
                url: "/form/apply-services",
                body,
            }),
        }),

    }),
});

export const { useApplyServicesMutation } = servicesApi;
