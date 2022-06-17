import axios from 'axios';
import consts from '../consts';
import rateLimit from 'axios-rate-limit';
import qs from 'qs';

import store from '../store';

const http = rateLimit(axios.create(), { maxRequests: 2, perMilliseconds: 1000, maxRPS: 2 })

const getData = (endpoint, params) => {
    return new Promise((resolve, reject) => {
        http({
            method: 'GET',
            url: consts.API_URL + endpoint,
            headers: {
                'Authorization': "Bearer " + store.getState().auth.token,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            params: params
        })
            .then((r) => {
                resolve(r);
            })
            .catch((err) => {
                reject(new Error(err))
            })
    });
};

const postData = (endpoint, data) => {
    return new Promise((resolve, reject) => {
        http({
            method: 'POST',
            url: consts.API_URL + endpoint,
            headers: {
                'Authorization': "Bearer " + store.getState().auth.token,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            data: qs.stringify(data)
        })
            .then((r) => {
                resolve(r);
            })
            .catch((err) => {
                reject(new Error(err))
            })
    });
};

const putData = (endpoint, data) => {
    return new Promise((resolve, reject) => {
        http({
            method: 'PUT',
            url: consts.API_URL + endpoint,
            headers: {
                'Authorization': "Bearer " + store.getState().auth.token,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            data: qs.stringify(data)
        })
            .then((r) => {
                resolve(r);
            })
            .catch((err) => {
                reject(new Error(err))
            })
    });
};

const patchData = (endpoint, data) => {
    return new Promise((resolve, reject) => {
        http({
            method: 'PATCH',
            url: consts.API_URL + endpoint,
            headers: {
                'Authorization': "Bearer " + store.getState().auth.token,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            data: qs.stringify(data)
        })
            .then((r) => {
                resolve(r);
            })
            .catch((err) => {
                reject(new Error(err))
            })
    });
};

const delData = (endpoint, data) => {
    return new Promise((resolve, reject) => {
        http({
            method: 'DELETE',
            url: consts.API_URL + endpoint,
            headers: {
                'Authorization': "Bearer " + store.getState().auth.token,
                "Content-Type": "application/x-www-form-urlencoded"
            },
            data: qs.stringify(data)
        })
            .then((r) => {
                resolve(r);
            })
            .catch((err) => {
                reject(new Error(err))
            })
    });
};

/* eslint import/no-anonymous-default-export: [2, {"allowObject": true}] */
export default {
    getData: getData,
    postData: postData,
    putData: putData,
    patchData: patchData,
    delData: delData
}