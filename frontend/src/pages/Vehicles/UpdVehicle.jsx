import { useParams } from "react-router-dom";

function UpdVehicle() {
    const id = useParams("id");
    return <h1>UpdVehicle</h1>
}

export default UpdVehicle;