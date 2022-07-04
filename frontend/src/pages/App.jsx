import { connect } from 'react-redux';
import { logout, tokenValidation } from '../store/actions/auth';

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { Container } from "react-bootstrap";
import Menu from '../components/Menu';
import Header from '../components/Header';

import Profile from './Profile';
import Areas from './Areas/Areas';
import AddArea from './Areas/AreaAdd';
import UpdateArea from './Areas/UpdateArea';
import Home from './Home';
import ListVehicles from './Vehicles/ListVehicles';
import AddVehicle from './Vehicles/AddVehicle';
import UpdVehicle from './Vehicles/UpdVehicle';

function App() {
    return <div style={{ display: "flex", flexDirection: "row" }}>
        <Router basename="/">
            <Header />
            <Menu />
            <Container fluid className="app-container">
                <Routes>
                    <Route path="vehicles">
                        <Route index element={<ListVehicles />} />
                        <Route path="add" element={<AddVehicle />} />
                        <Route path=":id" element={<UpdVehicle />} />
                    </Route>
                    <Route path="areas">
                        <Route index element={<Areas />} />
                        <Route path="add" element={<AddArea/>} />
                        <Route path=":id" element={<UpdateArea />} />
                    </Route>
                    <Route path="profile" element={<Profile />} />
                    <Route path="*" element={<Home />} />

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