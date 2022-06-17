import { Badge, Col, Row } from 'react-bootstrap';
import '../styles/vehicles.css';
import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types'

import cykelIcon from '../files/cykel_icon.png'

function VehicleCard({ vehicle }) {
    let navigate = useNavigate();

    function getEstadoCor() {
        switch (vehicle.estado) {
            case "Ocupada":
                return "danger";
            case "Avariada":
                return "secondary"
            default:
                return "success"
        }
    }
    return <Row className="vehicle-card" onClick={e => navigate("/vehicles/" + vehicle._id)}>
        <Col className="img d-none d-sm-block">
            <img width="80%" src={cykelIcon} alt="Bicicleta" />
        </Col>
        <Col xs={6} md={5}>
            <div>
                <b>Quadro: </b>
                {vehicle.nQuadro}
            </div>
            {/*<div>
                <b>Tipo: </b>
                <br/>
                {vehicle.tipo?.nome || "-"}
            </div>*/}
            <div>
                <b>Taxa: </b>
                <br />
                {vehicle.tipo?.valor || 0}€
            </div>
        </Col>
        <Col style={{ textAlign: "center" }} xs={4} md={4}>
            <div>
                <b>Estado:</b>
            </div>
            <div>
                <Badge pill bg={getEstadoCor()}>{vehicle.estado || "Disponível"}</Badge>
            </div>
        </Col>
    </Row>
}

VehicleCard.propTypes = {
    vehicle: PropTypes.string
}

export default VehicleCard;