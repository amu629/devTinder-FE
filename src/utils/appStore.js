import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReducer from "./feedSlice";
import friendReducer from "./friendSlice";
import requestSlice from "./requestSlice";

const appStore = configureStore({
    reducer: {
        user: userReducer,
        feed: feedReducer,
        friend: friendReducer,
        request: requestSlice
    },
})

export default appStore;