import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface UserState {
    isFriendsLoading: boolean;
    isError: boolean;
    friendsError: string | null;
    friends: any | null;
}

const initialState: UserState = {
    isFriendsLoading: false,
    isError: false,
    friendsError: null,
    friends: null,
};

// Get User Profile
export const getFriendsList = createAsyncThunk(
    "user/getFriendsList",
    async ({ page = 1, limit = 10, search = '' }: { page?: number; limit?: number, search?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.get(`/api/friend`, {
                params: { page, limit, ...(search && { search }) },
            });
            console.log('res', res);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch friends");
        }
    }
);


// Slice
const friendsSlice = createSlice({
    name: "friends",
    initialState,
    reducers: {},
    extraReducers: (builder) => {

        // Friends Profile
        builder.addCase(getFriendsList.pending, (state) => {
            state.isFriendsLoading = true;
            state.isError = false;
        });
        builder.addCase(getFriendsList.fulfilled, (state, action: PayloadAction<any>) => {
            state.isFriendsLoading = false;
            state.friends = action.payload;
        });
        builder.addCase(getFriendsList.rejected, (state, action) => {
            state.isFriendsLoading = false;
            state.isError = true;
            state.friendsError = action.payload as string;
        })
    }
})


export default friendsSlice.reducer;
export const selectFriends = (state: RootState) => state.friends