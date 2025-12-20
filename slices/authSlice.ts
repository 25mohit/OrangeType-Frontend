import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import Cookies from "js-cookie";
import { decryptData, encryptData } from "@/lib/encryption.server";
// Types
interface AuthState {
    user: any | null;
    otpRes: any | null;
    token: string | null;
    isLoading: boolean;
    isError: boolean;
    errorMessage: string | null;
    otpError: string | null;
    logoutResponse: any | null;
    isLoggedInUser: any | null;
    isValidUserName: any | null;
    checkUsernameLoading: boolean | null;
}

const initialState: AuthState = {
    user: null,
    otpRes: null,
    token: null,
    isLoading: false,
    isError: false,
    errorMessage: null,
    otpError: null,
    logoutResponse: null,
    isLoggedInUser: null,
    isValidUserName: null,
    checkUsernameLoading: false
};

// Async Thunks
export const registerUser = createAsyncThunk(
    "auth/register",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post("/api/auth/register", data);
            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Register failed");
        }
    }
);

export const loginUser = createAsyncThunk(
    "auth/login",
    async (data: { email: string; password: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.post("/api/auth/login", data);
            sessionStorage.setItem('a', JSON.stringify(res.data))

            return await decryptData(res.data)
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Login failed");
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get("/api/auth/logout");
            sessionStorage.removeItem('a')
            sessionStorage.removeItem('m')
            sessionStorage.removeItem('v')
            const decr = await decryptData(res.data)
            console.log('decr', decr);

            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "logout failed");
        }
    }
);

export const checkUserName = createAsyncThunk(
    "auth/check-username",
    async (param: string, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/auth/check-username/${param}`);
            // sessionStorage.removeItem('a')
            // const decr = await decryptData(res.data)
            // console.log('decr', decr);

            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "logout failed");
        }
    }
);

// Slice
const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        clearAuthState: () => initialState,
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.logoutResponse = null
        },
        setAuthFromStorage: (
            state,
            action: PayloadAction<{ user: any; token: string }>
        ) => {
            state.isLoggedInUser = action.payload.user
        },
    },
    extraReducers: (builder) => {
        // Register
        builder.addCase(registerUser.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(registerUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.user = action.payload;
            state.token = action.payload.token;
        });
        builder.addCase(registerUser.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload as string;
        });

        // Login
        builder.addCase(loginUser.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(loginUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.user = action.payload;
            state.isLoggedInUser = action.payload.user;
        });
        builder.addCase(loginUser.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload as string;
        });

        // logoutUser
        builder.addCase(logoutUser.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(logoutUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.logoutResponse = action.payload;
            state.isLoggedInUser = null
        });
        builder.addCase(logoutUser.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.errorMessage = action.payload as string;
        });

        // checkUserName
        builder.addCase(checkUserName.pending, (state) => {
            state.checkUsernameLoading = true;
            state.isError = false;
        });
        builder.addCase(checkUserName.fulfilled, (state, action: PayloadAction<any>) => {
            state.checkUsernameLoading = false;
            state.isValidUserName = action.payload;
        });
        builder.addCase(checkUserName.rejected, (state, action) => {
            state.checkUsernameLoading = false;
            state.isError = true;
            state.errorMessage = action.payload as string;
        });

    },
});

export const { clearAuthState, setAuthFromStorage, logout } = authSlice.actions;
export default authSlice.reducer;

// Selector
export const selectAuth = (state: RootState) => state.auth;
