import React from "react";
import { Button, Form } from "react-bootstrap";
import "../styles/login.css";
import { useForm } from "react-hook-form";
import PropTypes from 'prop-types'

import { connect } from 'react-redux';
import { login } from '../store/actions/auth';

function Login({ login }) {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        login(data.email, data.password, err => {
            if (err)
                alert(err)
        })
    };

    return (
        <div className="center">
            <Form onSubmit={handleSubmit(onSubmit)}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                        type="email"
                        placeholder="Enter email"
                        {...register("email")}
                    />
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control
                        type="password"
                        placeholder="Password"
                        {...register("password", { required: true })}
                    />
                    <p style={{ color: "red" }}>
                        {errors.password?.type === "required" && "Password Required"}
                    </p>
                </Form.Group>
                <Button variant="primary" type="submit">
                    Login
                </Button>
            </Form>
        </div>
    );
}

function mapStateToProps(state) {
    return {
        auth: state.auth
    }
}

function mapDispatchToProp(dispatch) {
    return {
        login(email, password, cb) {
            const action = login(email, password, cb)
            dispatch(action)
        }
    }
}

Login.propTypes = {
    login: PropTypes.func
}

export default connect(mapStateToProps, mapDispatchToProp)(Login)