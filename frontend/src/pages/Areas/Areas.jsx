import { connect } from 'react-redux';
import Maps from '../../components/Maps';
import { useState } from "react";
import { Button, Col, Form, FormControl, Row } from "react-bootstrap";
import { useQuery } from "react-query";
import api from "../../store/helpers/api";
import AreaCard from '../../components/AreaCard';
//wimport _ from 'lodash';
import { useNavigate } from 'react-router-dom';
import drawAreas from '../../utils/drawAreas';


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { useEffect } from "react";

function Areas(props) {
    const [pesquisa, setPesquisa] = useState();
    const [page, setPage] = useState(1);
    const [perPage, setPerPage] = useState(8);

    let { status, data, error } = GetAllAreas();
    const [areas, setAreas] = useState([]);

    let navigate = useNavigate();
    

    //Get all areas
    function GetAllAreas() {
        return useQuery(["areas", page, pesquisa, perPage], async () => {
            const { data } = await api.getData("areas", {page: page, perPage: perPage, nQuadro: pesquisa});
            setAreas(data);
            return data;
        });
    }

     useEffect(() => {
        setPage(1);
    }, [pesquisa, areas])

    function deleteArea(id){
        api.delData("areas/" + id, {})
           .then(() => {
            setAreas(areas.filter(function(t){return t._id !== id}));
           })
           .catch((e) => {
            console.log(e)
            alert("Algo correu mal ao remover a área.")
           });
    }

    function transformValue(target){
        if(target.value === 0 || target.value === ""){
            setPerPage(1)
        }else{
            setPerPage(target.value)
        }
    }

    return <>
            {status === "loading" ? (
                "Loading..."
            ) : status === "error" ? (
                <span>Error: {error.message}</span>
            ) : (
            <>
                <Maps areas = {areas} 
                    drawAreas = {drawAreas}
                    initDrawMap = {null} />
                
                <div className="ctn-all-area">
                    <div className="ctn_search">
                        <Form.Group className="mb-3 search">
                            <Form.Label>Area a procurar:</Form.Label>
                            <Form.Control onChange={e => setPesquisa(e.target.value)} />
                        </Form.Group>
                        <button className="btn_add" 
                                onClick={e => navigate("/areas/add")}>
                            <FontAwesomeIcon className="icon-add" icon={faCirclePlus} />
                        </button>
                    </div>
                    <div className="ctn-areas">
                        {
                            areas.map(v => 
                                <Col key={v._id} xs={12} className="area-col" >
                                    <AreaCard key={v._id} 
                                            areaInfo={v}
                                            deleteArea={deleteArea} />
                                </Col>)
                        }
                    </div>
                    <div>
                        <center>
                            <br />
                            <Button variant="outline-primary" onClick={e => setPage(p => p - 1)} disabled={page <= 1} >{"<"}</Button>
                            <span> Página {page} </span>
                            <Button variant="outline-primary" onClick={e => setPage(p => p + 1)} disabled={!areas || areas.length < perPage} >{">"}</Button>
                            <br />
                            <small>
                                Areas por página:
                                <FormControl type="number" min={1} step={1} value={perPage} onChange={({ target }) => transformValue(target)} style={{ width: "4rem", margin: "1rem", display: "inline-block" }} />
                            </small>
                        </center>
                    </div>
                </div>
            </>
            )}

        </>
}

function mapStateToProps(state) {
    return {
        auth: state.auth
    }
}

export default connect(mapStateToProps)(Areas)