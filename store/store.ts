import { configureStore } from "@reduxjs/toolkit";
import { setAxiosStore } from "@/lib/axios";
import { authReducer, challengeReducer, challengeResultReducer, featuresReducer, friendsReducer, notificationAuthReducer, notificationReducer, opponentReducer, organizationReducer, statisticsReducer, systemServicesReducer, testReducer, testThunk, uiReducer, userReducer } from "../slices";

export const store = configureStore({
    reducer: {
        notification: notificationReducer,
        auth: authReducer,
        user: userReducer,
        friends: friendsReducer,
        features: featuresReducer,
        test: testReducer,
        testThunk: testThunk,
        notifyAuth: notificationAuthReducer,
        system: systemServicesReducer,
        ui: uiReducer,
        statistics: statisticsReducer,
        challenge: challengeReducer,
        opponent: opponentReducer,
        challengeResult: challengeResultReducer,
        organization: organizationReducer,
    },
});

// ✅ Inject store into axios to break circular dependency
setAxiosStore(store);

// Infer types
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;
