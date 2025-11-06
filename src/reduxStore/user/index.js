import { createSlice } from "@reduxjs/toolkit";

import initialState from "./initialState";

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setState: (state, action) => {
            const { payload } = action;
            Object.keys(payload).forEach((key) => {
                state[key] = payload[key];
            });
        },
        updateUserData: (state, action) => {
            const { payload } = action;
            state = { ...state, ...payload };
        },
        getUserData: () => {},
        loginUser: () => {},
        logoutUser: () => {},
        toggleViewMode: () => {},
    },
});

export default userSlice;
