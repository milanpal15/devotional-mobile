import { all } from "redux-saga/effects";

import user from "@/reduxStore/user/sagas";

export default function* rootSaga() {
    yield all([user()]);
}
