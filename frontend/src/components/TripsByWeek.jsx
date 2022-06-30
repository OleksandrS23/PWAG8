import { useState } from "react";
import { Button } from "react-bootstrap";
import { useQuery } from "react-query";
import api from "../store/helpers/api";
import GraficoBarras from "./GraficoBarras";

export default function TripsByWeek() {
    const [page, setPage] = useState(1);
    const { status, data, error } = GetTripsByWeek();
    //Get all areas
    function GetTripsByWeek() {
        return useQuery(["GetTripsByWeek", page], async () => {
            const { data } = await api.getData("rotes/statistics/week", { page: page })
            return data;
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
                dataKey="_id"
                data={data}
                bars={[{ dataKey: "totalTrips" }]}
                area />
        </div>)
        }
    </>
}