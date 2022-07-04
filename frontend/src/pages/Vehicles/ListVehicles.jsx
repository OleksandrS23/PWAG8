import VehicleCard from "../../components/VehicleCard";
import api from "../../store/helpers/api";

import {
    useQuery
} from "react-query";
import { Button, Col, Form, FormControl, Row } from "react-bootstrap";
import { useState } from "react";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAdd } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function ListVehicles() {
    const [pesquisa, setPesquisa] = useState(null);
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(8);
    const { status, data, error } = GetVehicles();
    let navigate = useNavigate();

    function GetVehicles() {
        return useQuery(["vehicles", page, pesquisa, perPage], async () => {
            const { data } = await api.getData("vehicles", { page: page, perPage: perPage, nQuadro: pesquisa })
            return data;
        });
    }

    useEffect(() => {
        setPage(1);
    }, [pesquisa])

    return <Row style={{ minWidth: "100%", padding: "1rem" }}>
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
                    <h3>A carregar</h3>
                ) : status === "error" ? (
                    <span>Error: {error.message}</span>
                ) :
                    data.map(v => <Col xl={4} md={6} xs={12}><VehicleCard vehicle={v} /></Col>)
                }
            </Row>
            <Row>
                <center>
                    <br />
                    <Button variant="outline-primary" onClick={e => setPage(p => p - 1)} disabled={page <= 1} >{"<"}</Button>
                    <span> Página {page} </span>
                    <Button variant="outline-primary" onClick={e => setPage(p => p + 1)} disabled={!data || data.length < perPage} >{">"}</Button>
                    <br />
                    <small>
                        Veículos por página:
                        <FormControl type="number" min={1} step={1} value={perPage} onChange={({ target }) => setPerPage(target.value)} style={{ width: "4rem", margin: "1rem", display: "inline-block" }} />
                    </small>
                </center>
            </Row>
        </Col>
    </Row>
}

export default ListVehicles;