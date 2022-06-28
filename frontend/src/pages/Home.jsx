import { Col, Row } from 'react-bootstrap';
import TripsByVehicleType from '../components/TripsByVehicleType';
import TripsByWeek from '../components/TripsByWeek';
import VehicleStatus from '../components/VehicleStatus';
import '../styles/menu.css';

function Home() {

    return <Row style={{ width: "100%", height: "fit-content", margin: 0 }}>
        <Row style={{ height: "fit-content", margin: 0, padding: 0 }}>
            <Col lg={12}>
                <VehicleStatus />
            </Col>
        </Row>
        <Row style={{ height: "fit-content", margin: 0, padding: 0 }}>
            <Col xl={6}>
                <TripsByVehicleType />
            </Col>
            <Col xl={6}>
                <TripsByWeek />
            </Col>
        </Row>
    </Row>
}

export default Home;