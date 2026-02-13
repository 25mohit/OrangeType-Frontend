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
    frndRequestLoading: boolean;
    frndRequestErr: string | null;
    frndRequestRes: any | null;
    accpetReqstLoading: boolean;
    accpetReqstErr: string | null;
    accpetReqstRes: any | null;
    rejectReqstLoading: boolean;
    rejectReqstErr: string | null;
    rejectReqstRes: any | null;
    unFriendLoading: boolean;
    unFriendErr: string | null;
    unFriendRes: any | null;
    isFriendProfileLoading: boolean;
    friendProfileError: string | null;
    friendProfile: any | null;
    followUserLoading: boolean;
    followUserErr: string | null;
    followUserRes: any | null;
    unfollowUserLoading: boolean;
    unfollowUserErr: string | null;
    unfollowUserRes: any | null;
}

const initialState: UserState = {
    isError: false,
    isFriendsLoading: false,
    friendsError: null,
    friends: null,
    isSearchFriendsLoading: false,
    searchFriendsError: null,
    findFriends: null,
    frndRequestLoading: false,
    frndRequestErr: null,
    frndRequestRes: null,
    accpetReqstLoading: false,
    accpetReqstErr: null,
    accpetReqstRes: null,
    rejectReqstLoading: false,
    rejectReqstErr: null,
    rejectReqstRes: null,
    unFriendLoading: false,
    unFriendErr: null,
    unFriendRes: null,
    isFriendProfileLoading: false,
    friendProfileError: null,
    friendProfile: null,
    followUserLoading: false,
    followUserErr: null,
    followUserRes: null,
    unfollowUserLoading: false,
    unfollowUserErr: null,
    unfollowUserRes: null,
};

// Get Existing Friend
export const getExistingFriends = createAsyncThunk(
    "user/getExistingFriends",
    async ({ page = 1, limit = 10, search = '' }: { page?: number; limit?: number, search?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.get(`/api/friend`, {
                params: { page, limit, ...(search && { search }) },
            });

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch friends");
        }
    }
);

// Get Friend Profile
export const getFriendProfile = createAsyncThunk(
    "user/getFriendProfile",
    async ({ friendId = '' }: { friendId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.get(`/api/friend/${friendId}/profile`);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch friend profile");
        }
    }
);

// Search New Friend
export const searchNewFriends = createAsyncThunk(
    "user/searchNewFriends",
    async ({ search = '' }: { search?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.get(`/api/friend/search-new-friends?search=${search}`);

            return await decryptData(res.data);
        } catch (error: any) {
            return thunkAPI.rejectWithValue(error.response?.data?.message || "Unable to fetch friends");
        }
    }
);

// Send Friend Request
export const sendFriendRequest = createAsyncThunk(
    "user/sendFriendRequest",
    async ({ friendId = '' }: { friendId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.post(`/api/friend/request/${friendId}`);

            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to Send request");
        }
    }
);

// Accept Friend Request
export const acceptFriendRequest = createAsyncThunk(
    "user/acceptFriendRequest",
    async ({ friendId = '' }: { friendId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.post(`/api/friend/accept/${friendId}`);

            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to Accept request");
        }
    }
);

// Accept Friend Request
export const rejectFriendRequest = createAsyncThunk(
    "user/rejectFriendRequest",
    async ({ friendId = '' }: { friendId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.post(`/api/friend/reject/${friendId}`);

            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to Reject request");
        }
    }
);

// Accept Friend Request
export const unFriend = createAsyncThunk(
    "user/unFriend",
    async ({ friendId = '' }: { friendId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.delete(`/api/friend/${friendId}`);

            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to UnFriend");
        }
    }
);

// Follow User
export const followUser = createAsyncThunk(
    "user/followUser",
    async ({ userId = '' }: { userId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.post(`/api/friend/follow/${userId}`);

            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to Follow user");
        }
    }
);

// Unfollow User
export const unfollowUser = createAsyncThunk(
    "user/unfollowUser",
    async ({ userId = '' }: { userId?: string },
        thunkAPI
    ) => {
        try {
            const res = await axiosInstance.delete(`/api/friend/follow/${userId}`);

            return await decryptData(res.data);
        } catch (error: any) {
            const dec = await decryptData(error.response?.data);

            return thunkAPI.rejectWithValue((dec as any)?.message || "Unable to Unfollow user");
        }
    }
);

// Slice
const friendsSlice = createSlice({
    name: "friends",
    initialState,
    reducers: {
        clearFindFriends: (state) => {
            state.findFriends = [];
            state.frndRequestErr = null
            state.frndRequestRes = null
        },
        clearFriendResponse: (state) => {
            state.accpetReqstLoading = false
            state.accpetReqstErr = null
            state.accpetReqstRes = null
            state.rejectReqstLoading = false
            state.rejectReqstErr = null
            state.rejectReqstRes = null
            state.searchFriendsError = null
        },
        clearFollowUserResponse: (state) => {
            state.followUserLoading = false;
            state.followUserErr = null;
            state.followUserRes = null;
            state.unfollowUserLoading = false;
            state.unfollowUserErr = null;
            state.unfollowUserRes = null;
        },
    },
    extraReducers: (builder) => {

        // Get Friends List
        builder.addCase(getExistingFriends.pending, (state) => {
            state.isFriendsLoading = true;
            state.isError = false;
        });
        builder.addCase(getExistingFriends.fulfilled, (state, action: PayloadAction<any>) => {
            state.isFriendsLoading = false;
            state.friends = action.payload;
        });
        builder.addCase(getExistingFriends.rejected, (state, action) => {
            state.isFriendsLoading = false;
            state.isError = true;
            state.friendsError = action.payload as string;
        });

        // Get Friend Profile
        builder.addCase(getFriendProfile.pending, (state) => {
            state.isFriendProfileLoading = true;
            state.isError = false;
        });
        builder.addCase(getFriendProfile.fulfilled, (state, action: PayloadAction<any>) => {
            state.isFriendProfileLoading = false;
            state.friendProfile = action.payload.data;
        });
        builder.addCase(getFriendProfile.rejected, (state, action) => {
            state.isFriendProfileLoading = false;
            state.isError = true;
            state.friendProfileError = action.payload as string;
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

        // Search New Friends
        builder.addCase(sendFriendRequest.pending, (state) => {
            state.frndRequestLoading = true;
            state.isError = false;
        });
        builder.addCase(sendFriendRequest.fulfilled, (state, action: PayloadAction<any>) => {
            state.frndRequestLoading = false;
            state.frndRequestRes = action.payload;
        });
        builder.addCase(sendFriendRequest.rejected, (state, action) => {
            state.frndRequestLoading = false;
            state.isError = true;
            state.frndRequestErr = action.payload as string;
        });

        // Accept Request
        builder.addCase(acceptFriendRequest.pending, (state) => {
            state.accpetReqstLoading = true;
            state.isError = false;
        });
        builder.addCase(acceptFriendRequest.fulfilled, (state, action: PayloadAction<any>) => {
            state.accpetReqstLoading = false;
            state.accpetReqstRes = action.payload;
        });
        builder.addCase(acceptFriendRequest.rejected, (state, action) => {
            state.accpetReqstLoading = false;
            state.isError = true;
            state.accpetReqstErr = action.payload as string;
        })

        // Accept Request
        builder.addCase(rejectFriendRequest.pending, (state) => {
            state.rejectReqstLoading = true;
            state.isError = false;
        });
        builder.addCase(rejectFriendRequest.fulfilled, (state, action: PayloadAction<any>) => {
            state.rejectReqstLoading = false;
            state.rejectReqstRes = action.payload;
        });
        builder.addCase(rejectFriendRequest.rejected, (state, action) => {
            state.rejectReqstLoading = false;
            state.isError = true;
            state.rejectReqstErr = action.payload as string;
        })
        // Unfriend Friend
        builder.addCase(unFriend.pending, (state) => {
            state.unFriendLoading = true;
            state.isError = false;
        });
        builder.addCase(unFriend.fulfilled, (state, action: PayloadAction<any>) => {
            state.unFriendLoading = false;
            state.unFriendRes = action.payload;
        });
        builder.addCase(unFriend.rejected, (state, action) => {
            state.unFriendLoading = false;
            state.isError = true;
            state.unFriendErr = action.payload as string;
        })

        // Follow User
        builder.addCase(followUser.pending, (state) => {
            state.followUserLoading = true;
            state.isError = false;
        });
        builder.addCase(followUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.followUserLoading = false;
            state.followUserRes = action.payload;
        });
        builder.addCase(followUser.rejected, (state, action) => {
            state.followUserLoading = false;
            state.isError = true;
            state.followUserErr = action.payload as string;
        })

        // Unfollow User
        builder.addCase(unfollowUser.pending, (state) => {
            state.unfollowUserLoading = true;
            state.isError = false;
        });
        builder.addCase(unfollowUser.fulfilled, (state, action: PayloadAction<any>) => {
            state.unfollowUserLoading = false;
            state.unfollowUserRes = action.payload;
        });
        builder.addCase(unfollowUser.rejected, (state, action) => {
            state.unfollowUserLoading = false;
            state.isError = true;
            state.unfollowUserErr = action.payload as string;
        })
    }
})

export const { clearFindFriends, clearFriendResponse, clearFollowUserResponse } = friendsSlice.actions;

export default friendsSlice.reducer;
export const selectFriends = (state: RootState) => state.friends