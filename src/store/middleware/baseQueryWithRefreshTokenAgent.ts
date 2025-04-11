import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

import { prepareAuthHeadersAdmin } from "./adminHeader";

const baseURl = 'http://localhost:4000/api/v1/';

const baseQuery = fetchBaseQuery({
    baseUrl: baseURl || "https://api.agent.epicred.in/api/v1/",
    prepareHeaders: prepareAuthHeadersAdmin,
});


export const baseQueryWithRefreshTokenAgent: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);


    return result;
};