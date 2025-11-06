import { all, call, put, takeEvery } from "redux-saga/effects";

import userSlice from "@/reduxStore/user";
import userServices from "@/services/userServices";
import { notification } from "@/utils";

import initialState from "./initialState";

export const userActions = userSlice.actions;

export function* getUserData() {
    try {
        const accessToken = yield call(userServices.getAccessToken);
        if (!accessToken) return null;
        yield put(userActions.setState({ loading: true }));
        const { data, error, message } = yield call(userServices.getUserData);
        if (!error) {
            yield put(userActions.setState({ ...data, loggedIn: true }));
        } else {
            yield call(logoutUser);
            notification.info({
                message: "User logged out",
                description: message,
            });
        }
    } catch (error) {
        console.error("Error info: ", error);
    } finally {
        yield put(userActions.setState({ loading: false, initialLoading: false }));
    }
}

export function* loginUser({ payload }) {
    try {
        yield put(userActions.setState({ loading: true }));
        const { data, error } = yield call(userServices.login, payload);
        if (!error) {
            const { access_token, refresh_token, ...userData } = data;
            userServices.setAccessToken(access_token);
            userServices.setRefreshToken(refresh_token);
            yield put(userActions.setState({ ...userData, loggedIn: true, loading: false }));
        } else {
            notification.error({
                message: "Login failed",
                description: "wrong username or password",
            });
        }
        yield put(userActions.setState({ loading: false }));
    } catch (error) {
        console.error("Error info: ", error);
        yield put(userActions.setState(initialState));
        notification.error({
            message: "Login failed",
            description: "wrong username or password",
        });
    }
}

export function* logoutUser() {
    try {
        yield put(userActions.setState({ loading: true }));
        yield call(userServices.logout);
        notification.success({ message: "Logged out successfully" });
    } catch (error) {
        console.error("Error info: ", error);
        notification.error({ message: "Logout failed", description: error });
    } finally {
        yield put(userActions.setState(initialState));
    }
}

export default function* rootSaga() {
    yield all([
        takeEvery(userActions.loginUser.type, loginUser),
        takeEvery(userActions.logoutUser.type, logoutUser),
        takeEvery(userActions.getUserData.type, getUserData),
        getUserData(),
    ]);
}
