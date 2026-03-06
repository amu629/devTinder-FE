import { createSlice } from "@reduxjs/toolkit";

const friendSlice = createSlice({
    name: "friend",
    initialState: null,
    reducers: {
        addFriend: (state, action) => {
            return action.payload;
        },
        removeFriend: (state, action) => {
            return null;
        },
        removeAllFriend: (state, action) => {
            return null;
        }
    }
})

export const {addFriend, removeFriend, removeAllFriend} = friendSlice.actions;

export default friendSlice.reducer;