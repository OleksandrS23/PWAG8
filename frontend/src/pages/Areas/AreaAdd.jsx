import Maps from '../../components/Maps';
import { Form, Button } from "react-bootstrap";
import api from "../../store/helpers/api";
import drawAreas from '../../utils/drawAreas';
import { useQuery } from "react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import '../../styles/areas.css';
import { useNavigate } from 'react-router-dom';

function AddArea(props) {
    let navigate = useNavigate();
    const [polyline, setPolyline] = useState([]);
    const { status, data, error } = GetAllAreas();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        const { name, price } = data;
        polyline.push(polyline[0]);
        if (polyline.length > 1) {
            const arrayPoli = []
            polyline.forEach((latlng) => {
                arrayPoli.push([parseFloat(latlng.lng), parseFloat(latlng.lat)]);
            })
            const obj = {
                'name': name,
                'price': parseFloat(price),
                'polygon': {
                    'type': 'Polygon',
                    'coordinates': [arrayPoli]
                }
            }
            api.postData("areas", obj)
                .then(() => navigate("/areas"))
                .catch(alert)
        } else {
            alert('Desenho da área é obrigatório.');
        }

    };

    //Get Polyline 
    function pathPolylines(latLng) {
        polyline.push(latLng);
        setPolyline(polyline);
    }

    //Get all areas
    function GetAllAreas() {
        return useQuery("areas", async () => {
            const { data } = await api.getData("areas", {})
            return data;
        });
    }

    return <>
        {status === "loading" ? (
            "Loading..."
        ) : status === "error" ? (
            <span>Error: {error.message}</span>
        ) : (
            <>
                <Maps areas={data}
                    drawAreas={drawAreas}
                    polyline
                    getPath={pathPolylines}
                />

                <div className="ctn-all-area">
                    <div className="ctn_search">
                        <Form noValidate
                            onSubmit={handleSubmit(onSubmit)}
                            style={{ width: '100%' }}>
                            <Form.Group className="mb-3 search">
                                <Form.Label>Nome da Área:</Form.Label>
                                <Form.Control type="Text"
                                    placeholder="Insira o nome da área"
                                    className="form-input"
                                    {...register("name", { required: true })} />
                                <p style={{ color: "red" }}>
                                    {errors.name?.type === "required" && "Nome da Área é obrigatória!"}
                                </p>
                                <Form.Label>Preço:</Form.Label>
                                <Form.Control placeholder="Insira o preço da área"
                                    className="form-input"
                                    {...register("price", { required: true, min: 0.001, maxLength: 4 })} />
                                <p style={{ color: "red" }}>
                                    {errors.price?.type === "required" && "Valor da Area é obrigatória!"}
                                    {errors.price?.type === "maxLength" && "Valor só pode ter 4 digitos com o '.'."}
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