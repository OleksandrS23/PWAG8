import { useState } from "react";
import { Button } from "react-bootstrap";
import { useQuery } from "react-query";
import api from "../store/helpers/api";
import GraficoBarras from "./GraficoBarras";
import _ from 'lodash';

export default function TripsByVehicleType() {
    const [page, setPage] = useState(1);
    const { status, data, error } = GetTripsByVehicleType();
    const [types, setTypes] = useState([]);

    //Get all areas
    function GetTripsByVehicleType() {
        return useQuery(["GetTripsByVehicleType", page], async () => {
            const { data } = await api.getData("rotes/statistics/vehicleType", { page: page });
            return Object.entries(_.groupBy(data, "_id.day")).map(([key, value]) => {
                var result = { day: key };
                value.forEach(v => {
                    setTypes(types => {
                        if (!types.includes(v._id.vehicleType.nome))
                            return [...types, v._id.vehicleType.nome]
                        else
                            return types;
                    })
                    result[v._id.vehicleType.nome] = v.totalTrips;
                })
                return result;
            })
        });
    }

    return <>
        {status === "loading" ? (
            "Loading..."
        ) : status === "error" ? (
            <span>Error: {error.message}</span>
        ) : (<div style={{ height: "20rem" }}>
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between" }}>
                <Button size="sm" variant="outline-primary" onClick={e => setPage(p => p + 1)} >{"<"}</Button>
                <Button size="sm" variant="outline-primary" onClick={e => setPage(p => p - 1)} disabled={page <= 1} >{">"}</Button>
            </div>
            <GraficoBarras
                dataKey="day"
                data={data}
                bars={types.map(t => { return { dataKey: t } })}
            />
        </div>)
        }
    </>
}