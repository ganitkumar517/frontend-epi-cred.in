import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";

import { prepareAuthHeaders } from "./header";
import { logOutAccess } from "@/utils";

const baseURl = process.env.NEXT_PUBLIC_BASE_URL;

const baseQuery = fetchBaseQuery({
    baseUrl: baseURl || "https://api.epicred.in/api/v1",
    prepareHeaders: prepareAuthHeaders,
});
interface RefreshTokenResponse {
    accessToken: string;
}


export const baseQueryWithRefreshToken: BaseQueryFn<
    string | FetchArgs,
    unknown,
    FetchBaseQueryError
> = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    if (result?.error?.status === 401) {
        if (localStorage.getItem('refresh') && localStorage.getItem('token')) {
            try {
                const res = await baseQuery(
                    {
                        method: 'POST',
                        url: '/auth/verifyToken/',
                        body: { token: localStorage.getItem('refresh') },
                    },
                    api,
                    extraOptions,
                );
                if (res?.error?.status === 401) {
                    logOutAccess()
                } else {
                    const refreshResult = await baseQuery(
                        {
                            method: 'POST',
                            url: '/auth/refreshToken/',
                            body: { token: localStorage.getItem('refresh') },
                        },
                        api,
                        extraOptions,
                    );
                    if (refreshResult?.data) {
                        const { accessToken } = refreshResult?.data as RefreshTokenResponse;
                        localStorage.setItem('token', accessToken);
                        result = await baseQuery(args, api, extraOptions);
                        return result;
                    } else if (refreshResult?.error?.status === 401) {
                        logOutAccess()
                    }
                }
            } catch (err) {
                window.location.reload();
                logOutAccess()
            }
        } else if (
            !localStorage.getItem('refresh') &&
            localStorage.getItem('token')
        ) {
            window.location.reload();
            logOutAccess()
        }
    }
    return result;
};