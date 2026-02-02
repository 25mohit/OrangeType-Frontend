import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData, encryptData } from "@/lib/encryption.server";
// Types

interface UserState {
    isLoading: boolean;
    // isAchiveLoading: boolean;
    isError: boolean;
    userError: string | null;
    userProfile: any | null;
    // userAchiveError: string | null;
    userAchivements: any | null;
    isSocialLoading: boolean;
    socialError: string | null;
    socialResponse: any | null;
    isMobileLoading: boolean;
    mobileError: string | null;
    mobileResponse: any | null;
    isUserLoading: boolean;
    usernameError: string | null;
    mobileRes: any | null;
    usernameRes: any | null;
    countryRes: any | null;
    countryErr: string | null;
    isCountryLoading: boolean;
    queryRes: any | null;
    queryError: string | null;
    queryLoading: boolean;
    avatarRes: any | null;
    avatarError: string | null;
    avatarLoading: boolean;
}

const initialState: UserState = {
    isLoading: false,
    // isAchiveLoading: false,
    isError: false,
    userError: null,
    userProfile: null,
    // userAchiveError: null,
    userAchivements: null,
    isSocialLoading: false,
    socialError: null,
    socialResponse: null,
    isMobileLoading: false,
    mobileError: null,
    mobileResponse: null,
    isUserLoading: false,
    usernameError: null,
    mobileRes: null,
    usernameRes: null,
    countryRes: null,
    countryErr: null,
    isCountryLoading: false,
    queryLoading: false,
    avatarLoading: false,
    avatarRes: null,
    avatarError: null,
    queryRes: undefined,
    queryError: null
};


// Get User Profile
export const getUserProfile = createAsyncThunk(
    "user/getUserProfile",
    async (public_id: string, thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/api/profile/${public_id}`);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch user profile");
        }
    }
);

// Get User Achievements
// export const getUserAchivements = createAsyncThunk(
//     "user/getUserAchivements",
//     async (username: string, thunkAPI) => {
//         try {
//             const res = await axiosInstance.get(`/api/profile/${username}/achievements`);

//             return await decryptData(res.data);
//         } catch (error: any) {
//             return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch user profile");
//         }
//     }
// );

// Add Social Media Links
export const addSocialMedia = createAsyncThunk(
    "user/addSocialMedia",
    async (payload: {
        twitter?: string
        facebook?: string
        instagram?: string
    }, thunkAPI) => {
        try {
            const res = await axiosInstance.put(`/api/user/social-links`, payload);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to add");
        }
    }
);

// Add Mobile Number
export const addMobileNumber = createAsyncThunk(
    "user/addMobileNumber",
    async (mobile: { mobile: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.put(`/api/user/mobile`, mobile);

            return await decryptData(res.data);
        } catch (error: any) {
            // console.log('error', error)
            const decrypt = await decryptData(error.response?.data);
            console.log('decrypt',error, decrypt)
            return thunkAPI.rejectWithValue((decrypt as any)?.message?.message || "Unable to add mobile no");
        }
    }
);

// Add Username
export const addUserName = createAsyncThunk(
    "user/addUserName",
    async (username: { username: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.put(`/api/user/username`, username);

            const decrypt = await decryptData<{ success: boolean; user?: any }>(res.data)

            if (decrypt?.success) {
                sessionStorage.setItem(
                    'u',
                    JSON.stringify(
                        encryptData({ username: username.username })
                    )
                );
            }

            return decrypt;
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to add username");
        }
    }
);

// Add Country
export const addCountry = createAsyncThunk(
    "user/addCountry",
    async (country: { country: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.put(`/api/user/update-country`, country);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to add country");
        }
    }
);

// Send query
export const sendUserQuery = createAsyncThunk(
    "user/sendUserQuery",
    async (queryForm: { email: string, mobile?: string, message: string, reason: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.post(`/api/write-to-us`, queryForm);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to add country");
        }
    }
);

// Update Avatar
export const updateProfilePicture = createAsyncThunk(
    "user/updateProfilePicture",
    async (avatarUrl: { avatarUrl: string }, thunkAPI) => {
        try {
            const res = await axiosInstance.put(`/api/profile/avatar`, avatarUrl);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to Update Avatar");
        }
    }
);

// Slice
const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        resetUserState: () => initialState,
    },
    extraReducers: (builder) => {

        // User Profile
        builder.addCase(getUserProfile.pending, (state) => {
            state.isLoading = true;
            state.isError = false;
        });
        builder.addCase(getUserProfile.fulfilled, (state, action: PayloadAction<any>) => {
            state.isLoading = false;
            state.userProfile = action.payload.profile;
        });
        builder.addCase(getUserProfile.rejected, (state, action) => {
            state.isLoading = false;
            state.isError = true;
            state.userProfile = null;
            state.userError = action.payload as string;
        })

        // User Achievements
        // builder.addCase(getUserAchivements.pending, (state) => {
        //     state.isAchiveLoading = true;
        //     state.isError = false;
        // });
        // builder.addCase(getUserAchivements.fulfilled, (state, action: PayloadAction<any>) => {
        //     state.isAchiveLoading = false;
        //     state.userAchivements = action.payload;
        // });
        // builder.addCase(getUserAchivements.rejected, (state, action) => {
        //     state.isAchiveLoading = false;
        //     state.isError = true;
        //     state.userAchiveError = action.payload as string;
        // })

        // Social Media Links
        builder.addCase(addSocialMedia.pending, (state) => {
            state.isSocialLoading = true;
            state.isError = false;
        });
        builder.addCase(addSocialMedia.fulfilled, (state, action: PayloadAction<any>) => {
            state.isSocialLoading = false;
            state.socialResponse = action.payload;
        });
        builder.addCase(addSocialMedia.rejected, (state, action) => {
            state.isSocialLoading = false;
            state.isError = true;
            state.socialError = action.payload as string;
        })

        // Mobile
        builder.addCase(addMobileNumber.pending, (state) => {
            state.isMobileLoading = true;
            state.isError = false;
        });
        builder.addCase(addMobileNumber.fulfilled, (state, action: PayloadAction<any>) => {
            state.isMobileLoading = false;
            state.mobileResponse = action.payload;
        });
        builder.addCase(addMobileNumber.rejected, (state, action) => {
            state.isMobileLoading = false;
            state.isError = true;
            state.mobileError = action.payload as string;
        })

        // Username
        builder.addCase(addUserName.pending, (state) => {
            state.isUserLoading = true;
            state.isError = false;
        });
        builder.addCase(addUserName.fulfilled, (state, action: PayloadAction<any>) => {
            state.isUserLoading = false;
            state.usernameRes = action.payload;
        });
        builder.addCase(addUserName.rejected, (state, action) => {
            state.isUserLoading = false;
            state.isError = true;
            state.usernameError = action.payload as string;
        })

        // Add Country
        builder.addCase(addCountry.pending, (state) => {
            state.isCountryLoading = true;
            state.isError = false;
        });
        builder.addCase(addCountry.fulfilled, (state, action: PayloadAction<any>) => {
            state.isCountryLoading = false;
            state.countryRes = action.payload;
        });
        builder.addCase(addCountry.rejected, (state, action) => {
            state.isCountryLoading = false;
            state.isError = true;
            state.countryErr = action.payload as string;
        })

        // Send Query
        builder.addCase(sendUserQuery.pending, (state) => {
            state.queryLoading = true;
            state.isError = false;
        });
        builder.addCase(sendUserQuery.fulfilled, (state, action: PayloadAction<any>) => {
            state.queryLoading = false;
            state.queryRes = action.payload;
        });
        builder.addCase(sendUserQuery.rejected, (state, action) => {
            state.queryLoading = false;
            state.isError = true;
            state.queryError = action.payload as string;
        })

        // Update Avatar
        builder.addCase(updateProfilePicture.pending, (state) => {
            state.avatarLoading = true;
            state.isError = false;
        });
        builder.addCase(updateProfilePicture.fulfilled, (state, action: PayloadAction<any>) => {
            state.avatarLoading = false;
            state.avatarRes = action.payload;
        });
        builder.addCase(updateProfilePicture.rejected, (state, action) => {
            state.avatarLoading = false;
            state.isError = true;
            state.avatarError = action.payload as string;
        })
    }
})

export default userSlice.reducer;
export const { resetUserState } = userSlice.actions;

export const selectUser = (state: RootState) => state.user