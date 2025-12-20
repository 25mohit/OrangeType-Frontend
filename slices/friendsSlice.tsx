import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "../store/store";
import axiosInstance from "../lib/axios";
import { decryptData } from "@/lib/encryption.server";
// Types

interface UserState {
    isError: boolean;
    isFriendsLoading: boolean;
    friendsError: string | null;
    friends: any | null;
    isSearchFriendsLoading: boolean;
    searchFriendsError: string | null;
    findFriends: any | null;
}

const initialState: UserState = {
    isError: false,
    isFriendsLoading: false,
    friendsError: null,
    friends: null,
    isSearchFriendsLoading: false,
    searchFriendsError: null,
    findFriends: null,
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

// Get User Profile
export const searchNewFriends = createAsyncThunk(
    "user/searchNewFriends",
    async ({ search = '' }: { search?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.get(`/api/friend/search-new-friends?search=${search}`);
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

        // Get Friends List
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
        });

        // Search New Friends
        builder.addCase(searchNewFriends.pending, (state) => {
            state.isSearchFriendsLoading = true;
            state.isError = false;
        });
        builder.addCase(searchNewFriends.fulfilled, (state, action: PayloadAction<any>) => {
            state.isSearchFriendsLoading = false;
            state.findFriends = action.payload.data;
        });
        builder.addCase(searchNewFriends.rejected, (state, action) => {
            state.isSearchFriendsLoading = false;
            state.isError = true;
            state.searchFriendsError = action.payload as string;
        })
    }
})


export default friendsSlice.reducer;
export const selectFriends = (state: RootState) => state.friends