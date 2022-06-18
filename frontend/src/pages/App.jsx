import { connect } from 'react-redux';
import { logout, tokenValidation } from '../store/actions/auth';

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { Container } from "react-bootstrap";
import Menu from '../components/Menu';
import Header from '../components/Header';

import Vehicles from './Vehicles';
import Profile from './Profile';
import Areas from './Areas';
import Home from './Home';
import AddArea from './AreaAdd';

function App(props) {
    return <div style={{ display: "flex", flexDirection: "row" }}>
        <Router>
            <Header />
            <Menu />
            <Container fluid className="app-container">
                <Routes>
                    <Route path="/vehicles" element={<Vehicles />} />
                    <Route path="/areas" element={<Areas />} />
                    <Route path="/areas/add" element={<AddArea/>} />
                    <Route path="/profile" element={<Profile/>} />
                    <Route path="/" element={<Home />} />
                </Routes>
            </Container>
        </Router>
    </div>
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