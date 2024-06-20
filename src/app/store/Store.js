'use client';
import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { EpiCred } from './Api';

export const store = configureStore({
    reducer: {
        [EpiCred.reducerPath]: EpiCred.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(EpiCred.middleware),
});

setupListeners(store.dispatch);
