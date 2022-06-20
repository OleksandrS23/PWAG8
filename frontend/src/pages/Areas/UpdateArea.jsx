
import Maps from '../../components/Maps';
import { Form, Button } from "react-bootstrap";
import api from "../../store/helpers/api";
import drawAreas from '../../utils/drawAreas';
import { useQuery } from "react-query";
import { useForm } from "react-hook-form";
import '../../styles/areas.css';
import { useNavigate } from 'react-router-dom';
import { useParams } from "react-router-dom";

function UpdateArea(props){
    const { id } = useParams();
    let navigate = useNavigate();
    const { status, data, error } = GetArea();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    
    const onSubmit = (info) => {
        const {price} = info;
        const obj = {
            'name' : data.name,
            'price' : parseFloat(price),
            'polygon': {
                'type': 'Polygon',
                'coordinates': []
            }
        }
        api.putData("areas/" + id, obj)
            .then(() => navigate("/areas"))
            .catch(alert)
    };


    //Get all areas
    function GetArea() {
        return useQuery(["areaId", id], async () => {
            const { data } = await api.getData("areas/" + id, {})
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
            <Maps areas = {[data]} 
                  drawAreas = {drawAreas} />
            
            <div className="ctn-all-area">
                <div className="ctn_search">
                    <Form noValidate
                          onSubmit={handleSubmit(onSubmit)}
                          style={{width: '100%'}}>
                        <Form.Group className="mb-3 search">
                            <Form.Label>Nome da Área:</Form.Label>
                            <br />
                            <Form.Label className="form-custom-label">{data.name}</Form.Label>
                            <br />
                            <Form.Label>Preço:</Form.Label>
                            <Form.Control placeholder="Insira o preço da área"
                                        className="form-input" 
                                        {...register("price", {required: true, min: 0.001, maxLength: 4})}/>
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

export default UpdateArea;