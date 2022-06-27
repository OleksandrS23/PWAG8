import { Col, Row } from 'react-bootstrap';
import TripsByVehicleType from '../components/TripsByVehicleType';
import TripsByWeek from '../components/TripsByWeek';
import '../styles/menu.css';

function Home() {

    return <Row style={{ width: "100%", height: "100%", margin: 0 }}>
        <Row>
            <Col lg={12}>
                <></>
            </Col>
        </Row>
        <Row>
            <Col lg={6}>
                <TripsByVehicleType />
            </Col>
            <Col lg={6}>
                <TripsByWeek />
            </Col>
        </Row>
    </Row>
}

export default Home;