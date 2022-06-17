import VehicleCard from "../components/VehicleCard";
import api from "../store/helpers/api";

import {
    useQuery
} from "react-query";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useState } from "react";

import _ from 'lodash';

function Vehicles(props) {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(8);
    const { status, data, error } = GetVehicles();
    const [pesquisa, setPesquisa] = useState();

    function GetVehicles() {
        return useQuery(["vehicles", page], async () => {
            const { data } = await api.getData("vehicles", { page: page, perPage: perPage })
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
            <Col md={6}>
                <Row>
                    <Form.Group className="mb-3">
                        <Form.Label>Nº de quadro a procurar:</Form.Label>
                        <Form.Control onChange={e => setPesquisa(e.target.value)} />
                    </Form.Group>

                    {status === "loading" ? (
                        <h1>A carregar</h1>
                    ) : status === "error" ? (
                        <span>Error: {error.message}</span>
                    ) :
                        _.filter(data, reducePesquisa).map(v => <Col xl={6} sm={12}><VehicleCard vehicle={v} /></Col>)
                    }
                </Row>
                <Row>
                    <center>
                        <br />
                        <Button variant="outline-primary" onClick={e => setPage(p => p - 1)} disabled={page <= 1} >{"<"}</Button>
                        <span> Página {page} </span>
                        <Button variant="outline-primary" onClick={e => setPage(p => p + 1)} disabled={data.length < perPage} >{">"}</Button>
                    </center>
                </Row>
            </Col>
            <Col md={6}>
            </Col>
        </Row>
    </>
}

export default Vehicles;