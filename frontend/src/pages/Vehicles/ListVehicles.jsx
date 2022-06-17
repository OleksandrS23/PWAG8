import VehicleCard from "../../components/VehicleCard";
import api from "../../store/helpers/api";

import {
    useQuery
} from "react-query";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useState } from "react";

import _ from 'lodash';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd, faSearch } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function ListVehicles() {
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(8);
    const { status, data, error } = GetVehicles();
    const [pesquisa, setPesquisa] = useState();
    let navigate = useNavigate();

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

    return <Row>
        <Col>
            <Row>
                <Form.Group className="mb-3">
                    <Form.Label>Nº de quadro a procurar:</Form.Label>
                    <Row>
                        <Col xl={11} sm={11}>
                            <Form.Control onChange={e => setPesquisa(e.target.value)} />
                        </Col>
                        <Col xl={1} sm={1}>
                            <Button style={{ borderRadius: 100 }} onClick={e => navigate("add")}><FontAwesomeIcon icon={faAdd} /></Button>
                        </Col>
                    </Row>
                </Form.Group>

                {status === "loading" ? (
                    <h1>A carregar</h1>
                ) : status === "error" ? (
                    <span>Error: {error.message}</span>
                ) :
                    _.filter(data, reducePesquisa).map(v => <Col xl={4} md={6} xs={12}><VehicleCard vehicle={v} /></Col>)
                }
            </Row>
            <Row>
                <center>
                    <br />
                    <Button variant="outline-primary" onClick={e => setPage(p => p - 1)} disabled={page <= 1} >{"<"}</Button>
                    <span> Página {page} </span>
                    <Button variant="outline-primary" onClick={e => setPage(p => p + 1)} disabled={!data || data.length < perPage} >{">"}</Button>
                </center>
            </Row>
        </Col>
    </Row>
}

export default ListVehicles;