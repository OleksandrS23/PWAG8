
import Maps from '../components/Maps';
import { Col, Form, InputGroup, Row, Button } from "react-bootstrap";
import api from "../store/helpers/api";
import drawAreas from '../utils/drawAreas';
import { useQuery } from "react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import '../styles/areas.css';
import { useNavigate } from 'react-router-dom';

function AddArea(props){
    let navigate = useNavigate();
    const { status, data, error } = GetAllAreas();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    
    const onSubmit = (data) => {
       const object = {
            'name': data.name,
            'price': data.price,
            'polygon': {
                'type': 'Polygon',
                'coordinates': []
            }
       };
       saveArea(object)
    };

    
    //Save Area
    async function saveArea(object){
        console.log(object)
       await api.postData("areas", object)
                .then((value) => {
                    navigate("/areas");
                })
                .catch((e) => {
                    alert(e.response.data.message)
                })
       

    }

    //Get all areas
    function GetAllAreas() {
        return useQuery("areas", async () => {
            const { data } = await api.getData("areas", {})
            return data;
        });
    }

    return  <>
            {status === "loading" ? (
                "Loading..."
            ) : status === "error" ? (
                <span>Error: {error.message}</span>
            ) : (
            <>
            <Maps areas = {data} 
                  drawAreas = {drawAreas} />
            
            <div className="ctn-all-area">
                <div className="ctn_search">
                    <Form noValidate
                          onSubmit={handleSubmit(onSubmit)}
                          style={{width: '100%'}}>
                        <Form.Group className="mb-3 search">
                            <Form.Label>Nome da Área:</Form.Label>
                            <Form.Control type="Text"
                                        placeholder="Insira o nome da área"
                                        className="form-input"
                                        {...register("name", {required: true})}/>
                            <p style={{ color: "red" }}>
                                {errors.name?.type === "required" && "Nome da Área é obrigatória!"}
                            </p>
                            <Form.Label>Preço:</Form.Label>
                            <Form.Control type="number"
                                        placeholder="Insira o preço da área"
                                        className="form-input" 
                                        {...register("price", {required: true})}/>
                            <p style={{ color: "red" }}>
                                {errors.price?.type === "required" && "Valor da Area é obrigatória!"}
                            </p>
                            <Button type="submit"
                                    className="btn-submit">GUARDAR</Button>
                        </Form.Group>
                    </Form>    
                </div>
            </div>
            
            </>
            )}
        </>
}

export default AddArea;