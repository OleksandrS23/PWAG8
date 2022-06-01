import {
    LOGIN_SUCCESS,
    LOGIN_FAIL,
    LOGOUT,
    SET_USER
} from "../types";

import consts from '../consts';
import axios from 'axios';

export function login(email, password, callback) {
    return dispatch => {
        axios.post(consts.API_URL + "auth/login", { email, password }, consts.HEADER_SIMPLE)
            .then(res => {
                if (res.data.error || !res.data.user) {
                    dispatch({
                        type: LOGIN_FAIL
                    })
                    localStorage.removeItem("token");
                    callback("Login failed");
                } else {
                    dispatch({
                        type: LOGIN_SUCCESS,
                        payload: {
                            user: res.data.user,
                            token: res.data.access_token
                        }
                    });
                    localStorage.setItem("token", res.data.access_token);
                    callback();
                }
            }).catch(err => {
                console.log(err)
                dispatch({
                    type: LOGIN_FAIL
                })
                localStorage.removeItem("token");
                callback(err);
            })
    }
};

export function tokenValidation(token, callback) {
    return dispatch => {
        axios.get(consts.API_URL + "auth", {
            headers: {
                "Access-Control-Allow-Origin": "*",
                'Content-Type': 'application/json',
                'Authorization': "Bearer " + token,
            }
        })
            .then(res => {
                if (!res.data || res.data.error) {
                    dispatch({
                        type: LOGIN_FAIL
                    })
                    localStorage.removeItem("token");
                    callback("Login failed");
                } else {
                    dispatch({
                        type: LOGIN_SUCCESS,
                        payload: {
                            user: res.data,
                            token: token
                        }
                    });
                    localStorage.setItem("token", res.data.access_token);
                    callback();
                }
            }).catch(err => {
                dispatch({
                    type: LOGIN_FAIL
                })
                localStorage.removeItem("token");
                callback(err);
            })
    }
};

export function logout() {
    localStorage.removeItem("token");
    return {
        type: LOGOUT,
    };
};