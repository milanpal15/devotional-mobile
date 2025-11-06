import AsyncStorage from "@react-native-async-storage/async-storage";
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";

import sagas from "./sagas";
import userSlice from "./user";

const createReduxStore = async () => {
    const sagaMiddleware = createSagaMiddleware();

    const persistedState = await AsyncStorage.getItem("reduxState");
    const ignoredKeys = [];

    const filteredPersistedState = persistedState ? JSON.parse(persistedState) : {};

    const store = configureStore({
        reducer: {
            [userSlice.name]: userSlice.reducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                serializableCheck: {
                    ignoredActions: ignoredKeys.map((stateKey) => stateKey + "/setState"),
                    ignoredPaths: ignoredKeys,
                },
            }).concat([sagaMiddleware]),
        preloadedState: filteredPersistedState,
    });

    store.subscribe(() => {
        AsyncStorage.setItem("reduxState", JSON.stringify(store.getState()));
    });

    sagaMiddleware.run(sagas);

    return store;
};

export { createReduxStore };
