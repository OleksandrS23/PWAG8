import { connect } from 'react-redux';
import { logout, tokenValidation } from '../store/actions/auth';

import { Col, Container, Row } from "react-bootstrap";

function Home(props) {
    return <Container fluid>
        <Row>
            <Col>
                <a href="#" onClick={props.logout}>LOGOUT</a>
            </Col>
        </Row>
    </Container>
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