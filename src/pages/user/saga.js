// src/store/userSaga.js
import { call, put, takeEvery } from "redux-saga/effects";
import {
  fetchUsersRequest,
  fetchUsersSuccess,
  fetchUsersFailure,
  addUserRequest,
  addUserSuccess,
  addUserFailure,
} from "./userSlice";

// Mock API call
const fetchUsersApi = () =>
  new Promise((res) =>
    setTimeout(() => res(JSON.parse(localStorage.getItem("users") || "[]")), 500)
  );

const addUserApi = (user) =>
  new Promise((res) =>
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const newUsers = [...users, user];
      localStorage.setItem("users", JSON.stringify(newUsers));
      res(user);
    }, 500)
  );

// Fetch Users Saga
function* fetchUsersSaga() {
  try {
    const users = yield call(fetchUsersApi);
    yield put(fetchUsersSuccess(users));
  } catch (error) {
    yield put(fetchUsersFailure(error.message));
  }
}

// Add User Saga
function* addUserSaga(action) {
  try {
    const user = yield call(addUserApi, action.payload);
    yield put(addUserSuccess(user));
  } catch (error) {
    yield put(addUserFailure(error.message));
  }
}

export function* watchUserSagas() {
  yield takeEvery(fetchUsersRequest.type, fetchUsersSaga);
  yield takeEvery(addUserRequest.type, addUserSaga);
}
