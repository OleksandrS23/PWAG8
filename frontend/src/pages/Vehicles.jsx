import VehicleCard from "../components/VehicleCard";
import api from "../store/helpers/api";

import {
    useQuery
} from "react-query";
import { Col, Form, Row } from "react-bootstrap";
import { useState } from "react";

import _ from 'lodash';

function Vehicles(props) {
    const { status, data, error } = GetVehicles();
    const [pesquisa, setPesquisa] = useState();

    function GetVehicles() {
        return useQuery("vehicles", async () => {
            const { data } = await api.getData("vehicles", {})
            return data;
        });
    }

    function reducePesquisa(el) {
        if (!pesquisa)
            return true
        return el.nQuadro.includes(pesquisa);
    }

    return <>
        <Row>
            {status === "loading" ? (
                "Loading..."
            ) : status === "error" ? (
                <span>Error: {error.message}</span>
            ) : (
                <>
                    <Form.Group className="mb-3">
                        <Form.Label>Nº de quadro a procurar:</Form.Label>
                        <Form.Control onChange={e => setPesquisa(e.target.value)} />
                    </Form.Group>
                    {
                        _.filter(data, reducePesquisa).map(v => <Col xl={4} xs={12}><VehicleCard vehicle={v} /></Col>)
                    }
                </>
            )
            }
        </Row>
    </>
}

export default Vehicles;