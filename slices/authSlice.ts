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
    checkPassLoading: boolean | null;
    isValidPassRes: any | null;
    passError: string | null;
    updatePassLoad: boolean;
    isUpdateRes: any | null;
    updatePassErr: string | null;
    forgotLoading: boolean;
    forgotRes: any | null;
    forgotErr: string | null;
    resetLoading: boolean;
    resetRes: any | null;
    resetErr: string | null;
    socialLoading: boolean;
    socialRes: any | null;
    socialErr: string | null;
}

type DecryptedError = {
    message?: string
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
    checkUsernameLoading: false,
    checkPassLoading: false,
    isValidPassRes: null,
    passError: null,
    updatePassLoad: false,
    isUpdateRes: null,
    updatePassErr: null,
    forgotLoading: false,
    forgotRes: null,
    forgotErr: null,
    resetLoading: false,
    resetRes: null,
    resetErr: null,
    socialLoading: false,
    socialRes: null,
    socialErr: null,
};

// Async Thunks
export const registerUser = createAsyncThunk(
    "auth/register",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post("/api/auth/register", data);
            return await decryptData(res.data);
        } catch (error: any) {

            console.log('error', error)
            if (error.response.data.message !== null) {
                return thunkAPI.rejectWithValue(error.response.data.message);
            } else {
                const decrypt = await decryptData<DecryptedError>(error.response.data)

                return thunkAPI.rejectWithValue(decrypt?.message || "Register failed");
            }
        }
    }
);

export const loginUser = createAsyncThunk(
    "auth/login",
    async (data: { email: string; password: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.post("/api/auth/login", data);
            localStorage.setItem('a', JSON.stringify(res.data))

            const decrypt = await decryptData(res.data)

            if (decrypt && typeof decrypt === 'object' && 'token' in decrypt) {
                localStorage.setItem("auth_token", decrypt.token as string);
            }

            return decrypt
        } catch (error: any) {

            const decrypt = await decryptData<DecryptedError>(error.response.data)
            return thunkAPI.rejectWithValue(decrypt?.message || "Login failed");
        }
    }
);

export const socialMediaLogin = createAsyncThunk(
    "auth/socialMediaLogin",
    async ({ payload }: { payload: any }, thunkAPI) => {

        try {
            const res = await axiosInstance.post("/api/auth/social-login", payload);

            localStorage.setItem('a', JSON.stringify(res.data))

            const decrypt = await decryptData(res.data)

            if (decrypt && typeof decrypt === 'object' && 'token' in decrypt) {
                localStorage.setItem("auth_token", decrypt.token as string);
            }

            return decrypt
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to process social login");
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_, thunkAPI) => {
        try {
            const res = await axiosInstance.get("/api/auth/logout");
            localStorage.removeItem('a')
            sessionStorage.removeItem('m')
            sessionStorage.removeItem('u')
            sessionStorage.removeItem('v')
            const decr = await decryptData(res.data)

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

            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "logout failed");
        }
    }
);

export const checkCurrentPasswordForUpdate = createAsyncThunk(
    "auth/check-password",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/user/check-password`, data);
            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "check pass failed");
        }
    }
);

export const updateCurrentPassword = createAsyncThunk(
    "auth/update-password",
    async (data: any, thunkAPI) => {
        try {
            const res = await axiosInstance.put(`/api/user/update-password`, data);
            return res.data;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "update pass failed");
        }
    }
);

export const forgotPassword = createAsyncThunk(
    "auth/forgot-password",
    async (email: any, thunkAPI) => {

        try {
            const res = await axiosInstance.post(`/api/auth/forgot-password`, email);
            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to process forgot password");
        }
    }
);

export const resetPassword = createAsyncThunk(
    "auth/reset-password",
    async ({ token, password }: { token: string, password: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/auth/reset-password/${token}`, { password });
            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to process forgot password");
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
        updateUsernameAfterUpdate: (state, action: PayloadAction<{ username: string }>) => {
            state.isLoggedInUser = { ...state.isLoggedInUser, username: action.payload.username }
        },
        resetRegisterState: (state) => {
            state.user = null;
            state.isLoading = false;
            state.isError = false;
            state.errorMessage = null;
            // state.isValidUserName = null;
        },
        resetIsValidUserName: (state) => {
            state.isValidUserName = null;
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

        // Check current password for Update
        builder.addCase(checkCurrentPasswordForUpdate.pending, (state) => {
            state.checkPassLoading = true;
            state.isError = false;
        });
        builder.addCase(checkCurrentPasswordForUpdate.fulfilled, (state, action: PayloadAction<any>) => {
            state.checkPassLoading = false;
            state.isValidPassRes = action.payload;
        });
        builder.addCase(checkCurrentPasswordForUpdate.rejected, (state, action) => {
            state.checkPassLoading = false;
            state.isError = true;
            state.passError = action.payload as string;
        });

        // Update Password
        builder.addCase(updateCurrentPassword.pending, (state) => {
            state.updatePassLoad = true;
            state.isError = false;
        });
        builder.addCase(updateCurrentPassword.fulfilled, (state, action: PayloadAction<any>) => {
            state.updatePassLoad = false;
            state.isUpdateRes = action.payload;
        });
        builder.addCase(updateCurrentPassword.rejected, (state, action) => {
            state.updatePassLoad = false;
            state.isError = true;
            state.updatePassErr = action.payload as string;
        });

        // Update Password
        builder.addCase(forgotPassword.pending, (state) => {
            state.forgotLoading = true;
            state.isError = false;
        });
        builder.addCase(forgotPassword.fulfilled, (state, action: PayloadAction<any>) => {
            state.forgotLoading = false;
            state.forgotRes = action.payload;
        });
        builder.addCase(forgotPassword.rejected, (state, action) => {
            state.forgotLoading = false;
            state.isError = true;
            state.forgotErr = action.payload as string;
        });

        // Reset Password
        builder.addCase(resetPassword.pending, (state) => {
            state.resetLoading = true;
            state.isError = false;
        });
        builder.addCase(resetPassword.fulfilled, (state, action: PayloadAction<any>) => {
            state.resetLoading = false;
            state.resetRes = action.payload;
        });
        builder.addCase(resetPassword.rejected, (state, action) => {
            state.resetLoading = false;
            state.isError = true;
            state.resetErr = action.payload as string;
        });

        // Social Login
        builder.addCase(socialMediaLogin.pending, (state) => {
            state.socialLoading = true;
            state.isError = false;
        });
        builder.addCase(socialMediaLogin.fulfilled, (state, action: PayloadAction<any>) => {
            state.socialLoading = false;
            state.socialRes = action.payload;
            state.user = action.payload;
            state.isLoggedInUser = action.payload.user;
        });
        builder.addCase(socialMediaLogin.rejected, (state, action) => {
            state.socialLoading = false;
            state.isError = true;
            state.socialErr = action.payload as string;
        });

    },
});

export const { clearAuthState, setAuthFromStorage, logout, updateUsernameAfterUpdate, resetRegisterState, resetIsValidUserName } = authSlice.actions;
export default authSlice.reducer;

// Selector
export const selectAuth = (state: RootState) => state.auth;
