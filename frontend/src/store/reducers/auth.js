import {
    LOGIN_SUCCESS,
    LOGIN_FAIL,
    LOGOUT,
    SET_USER
} from "../types";

let initialState = {
    isLoggedIn: false,
    user: null,
    token: null
};

export default function Auth(state = initialState, action) {
    const { type, payload } = action;

    switch (type) {
        case LOGIN_SUCCESS:
            return {
                ...state,
                isLoggedIn: true,
                user: payload.user,
                token: payload.token,
            };
        case LOGIN_FAIL:
            return {
                ...state,
                isLoggedIn: false,
                user: null,
                token: null,
            };
        case LOGOUT:
            return {
                ...state,
                isLoggedIn: false,
                user: null,
                token: null,
            };
        case SET_USER:
            if (payload.user) {
                return {
                    ...state,
                    user: payload.user
                };
            } else {
                return {
                    ...state,
                    isLoggedIn: false,
                    user: null,
                    token: null,
                };
            }
        default:
            return state;
    }
}