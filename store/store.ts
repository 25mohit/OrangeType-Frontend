import { configureStore } from "@reduxjs/toolkit";
import { setAxiosStore } from "@/lib/axios";
import { authReducer, friendsReducer, notificationReducer, userReducer } from "../slices";

export const store = configureStore({
    reducer: {
        notification: notificationReducer,
        auth: authReducer,
        user: userReducer,
        friends: friendsReducer
    },
});

// ✅ Inject store into axios to break circular dependency
setAxiosStore(store);

// Infer types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
