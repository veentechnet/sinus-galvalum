import { configureStore } from "@reduxjs/toolkit";
import { api, api_staff } from "./api";

export const store = configureStore({
    reducer: {
        [api.reducerPath]: api.reducer,
        [api_staff.reducerPath]: api_staff.reducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware, api_staff.middleware),
    devTools: false,
});

// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
