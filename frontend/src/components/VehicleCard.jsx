import { Badge } from 'react-bootstrap';
import '../styles/vehicles.css';

import cykelIcon from '../files/cykel_icon.png'

function VehicleCard({ vehicle }) {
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
    return <div className="vehicle-card">
        <div>
            <img width="60" src={cykelIcon} alt="Bicicleta" />
        </div>
        <div>
            <div>
                <b>Quadro: </b>
                {vehicle.nQuadro}
            </div>
            <div>
                <b>Tipo: </b>
                {vehicle.tipo?.nome || "-"}
            </div>
            <div>
                <b>Taxa: </b>
                {vehicle.tipo?.valor || 0}€
            </div>
        </div>
        <div style={{ textAlign: "center" }}>
            <div>
                <b>Estado:</b>
            </div>
            <div>
                <Badge pill bg={getEstadoCor()}>{vehicle.estado || "Disponível"}</Badge>
            </div>
        </div>
    </div>
}

export default VehicleCard;