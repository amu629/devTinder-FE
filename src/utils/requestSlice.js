import { createSlice } from "@reduxjs/toolkit";

const requestSlice = createSlice({
    name: "request",
    initialState: null,
    reducers: {
        addRequest: (state, action) => {
            return action.payload;
        },
        removeRequest: (state, action) => {
            const newRequest = state.filter((data) => data._id !== action.payload);
            return newRequest;
        },
        removeAllRequest: (state, action) => {
            return null;
        }
    }
})

export const {addRequest, removeRequest, removeAllRequest} = requestSlice.actions;

export default requestSlice.reducer;