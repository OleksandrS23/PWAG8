import { useQuery } from "react-query";
import api from "../store/helpers/api";
import _ from 'lodash';
import { Row } from "react-bootstrap";

function Status({ number, status }) {
    return <div style={{ display: "flex", justifyContent: "center", alignItems: "center", borderRadius: "50%", backgroundColor: "whitesmoke", width: "8rem", height: "8rem", margin: "1rem" }}>
        <center>
            <h3>{number || 0}</h3>
            <small><i>{status}</i></small>
        </center>
    </div>
}

export default function VehicleStatus() {
    const { status, data, error } = GetVehicleStatus();
    //Get all areas
    function GetVehicleStatus() {
        return useQuery("VehicleStatus", async () => {
            const { data } = await api.getData("vehicles/statistics/status", {})
            return data;
        });
    }

    return <center>
        <h3>Estado dos veículos</h3>
        {status === "loading" ? (
            "Loading..."
        ) : status === "error" ? (
            <span>Error: {error.message}</span>
        ) : (<Row style={{ width: "fit-content" }}>
            {
                ["Disponível", "Ocupada", "Avariada"].map(e => <Status number={_.find(data, { _id: e })?.total} status={e} />)
            }

        </Row>)
        }
    </center>
}