import { authApi } from "./authApi";
import { agentApi } from "./agentApi";
import { blogApi } from "./blogApi";
import { toolsApi } from "./toolsApi";
import { homeApi } from "./homeApi";
import { dashboardApi } from "./dashboardApi"
import { servicesApi } from "./servicesApi";
export const apiReducers = {
  [authApi.reducerPath]: authApi.reducer,
  [blogApi.reducerPath]: blogApi.reducer,
  [toolsApi.reducerPath]: toolsApi.reducer,
  [homeApi.reducerPath]: homeApi.reducer,
  [dashboardApi.reducerPath]: dashboardApi.reducer,
  [servicesApi.reducerPath]: servicesApi.reducer,
  [agentApi.reducerPath]: agentApi.reducer,
};

export const apiMiddleware = [
  authApi.middleware,
  blogApi.middleware,
  toolsApi.middleware,
  homeApi.middleware,
  dashboardApi.middleware,
  servicesApi.middleware,
  agentApi.middleware,
];
