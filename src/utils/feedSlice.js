import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name: "feed",
    initialState: null,
    reducers: {
        addFeed: (state, action) => {
            return action.payload
        },
        removeFeed: (state, action) => {
            const newFeed = state.filter((data) => data._id !== action.payload);
            return newFeed;
        },
        removeAllFeed: (state, action) => {
            return null;
        }

    }
})

export const {addFeed, removeFeed, removeAllFeed} = feedSlice.actions;

export default feedSlice.reducer;