import { connect } from 'react-redux';
import { logout, tokenValidation } from '../store/actions/auth';

import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import { Container } from "react-bootstrap";
import Menu from '../components/Menu';

function Home(props) {
    return <div style={{ display: "flex", flexDirection: "row" }}>
        <Router>
            <Menu />
            <Container fluid className="app-container">
                <Routes>
                    <Route path="/vehicles" element={<h1>VEHICLES</h1>} />
                    <Route path="/areas" element={<h1>AREAS</h1>} />
                    <Route path="/profile" element={<h1>PROFILE</h1>} />
                    <Route path="/" element={<h1>HOME</h1>} />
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

export default connect(mapStateToProps, mapDispatchToProp)(Home)