import { connect } from 'react-redux';
import Maps from '../../components/Maps';
import { useState } from "react";
import { Col, Form, Row } from "react-bootstrap";
import { useQuery } from "react-query";
import api from "../../store/helpers/api";
import AreaCard from '../../components/AreaCard';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';
import drawAreas from '../../utils/drawAreas';


import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCirclePlus } from '@fortawesome/free-solid-svg-icons';
import { createPortal } from 'react-dom';

function Areas(props) {
    const { status, data, error } = GetAllAreas();
    const [pesquisa, setPesquisa] = useState();

    const [areas, setAreas] = useState(null);
    
    let navigate = useNavigate();

    //Get all areas
    function GetAllAreas() {
        return useQuery("areas", async () => {
            const { data } = await api.getData("areas", {});
            setAreas(data);
            return data;
        });
    }

    function reducePesquisa(el) {
        if (!pesquisa)
            return true
        return el.name.toLowerCase().includes(pesquisa.toLowerCase());
    }

    
    function deleteArea(id){
        api.delData("areas/" + id, {})
           .then(() => {
            setAreas(areas.filter(function(t){
                return t._id != id}
            ));
           })
           .catch((e) => {
            alert("Algo correu mal ao remover a área.")
           });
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
                        _.filter(areas, reducePesquisa).map(v => 
                            <Col xs={12} className="area-col" >
                                <AreaCard key={v._id} 
                                          areaInfo={v}
                                          deleteArea={deleteArea} />
                            </Col>)
                    }
                </div>
                
                <div style={{paddingBottom:'10rem'}}></div>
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