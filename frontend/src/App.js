import React, { useEffect } from "react";
import { connect } from 'react-redux';
import Home from "./pages/App";
import Login from "./pages/Login";
import PropTypes from 'prop-types';

import { tokenValidation, logout } from './store/actions/auth';

function App(props) {

  useEffect(() => {
    if (!props.auth.isLoggedIn) {
      if (localStorage.getItem("token"))
        props.tokenValidation(localStorage.getItem("token"), err => {
          if (err)
            console.log(err)
        })
    }
  });

  if (!props.auth.isLoggedIn)
    return (
      <Login />
    );
  else
    return (
      <Home />
    )
}

App.propTypes = {
  auth: PropTypes.object,
  tokenValidation: PropTypes.func,
  logout: PropTypes.func,
}

function mapStateToProps(state) {
  return {
    auth: state.auth
  }
}

function mapDispatchToProp(dispatch) {
  return {
    tokenValidation(token, cb) {
      const action = tokenValidation(token, cb)
      dispatch(action)
    },
    logout() {
      const action = logout()
      dispatch(action)
    }
  }
}

export default connect(mapStateToProps, mapDispatchToProp)(App)
