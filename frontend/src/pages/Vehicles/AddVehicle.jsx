import { Button, Card, Container, Form } from "react-bootstrap";
import { useQuery } from "react-query";
import api from "../../store/helpers/api";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

function AddVehicle() {
    const { status, data, error } = GetVehiclesType();
    const { register, handleSubmit, formState: { errors } } = useForm();
    let navigate = useNavigate();

    function GetVehiclesType() {
        return useQuery("vehicles", async () => {
            const { data } = await api.getData("vehicleType", {})
            return data;
        });
    }

    const onSubmit = data => {
        api.postData("vehicles", data)
            .then(res => {
                navigate("/vehicles")
            })
            .catch(alert)
    };

    return <Container>
        <Card>
            <Card.Header>Adicionar Veículo</Card.Header>
            <Card.Body>
                {
                    status === "loading" ? (
                        <h1>A carregar</h1>
                    ) : status === "error" ? (
                        <span>Error: {error.message}</span>
                    ) : <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tipo:</Form.Label>
                            <Form.Select {...register("tipo", { required: true })}>
                                {
                                    data.map(t => <option value={t._id}>{t.nome}</option>)
                                }
                            </Form.Select>
                            <span className="form-feedback">
                                {errors.tipo?.type === 'required' && "É obrigatório seleccionar um tipo"}
                            </span>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Número do Quadro:</Form.Label>
                            <Form.Control  {...register("nQuadro", { required: true, minLength: 5, maxLength: 20 })} />
                            <span className="form-feedback">
                                {errors.nQuadro?.type === 'required' && "É obrigatório preencher o número de quadro"}
                                {errors.nQuadro && errors.nQuadro?.type !== 'required' && "O número de quadro deve ter entre 5 a 20 caractéres"}
                            </span>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Estado:</Form.Label>
                            <Form.Select disabled>
                                <option disabled>Seleccionar um estado</option>
                                <option valur="Disponível">Disponível</option>
                                <option valur="Ocupada" disabled>Ocupada</option>
                                <option valur="Avariada">Avariada</option>
                            </Form.Select>
                        </Form.Group>
                    </Form>
                }
            </Card.Body>
            <Card.Footer>
                <center>
                    <Button onClick={handleSubmit(onSubmit)} type="submit">Adicionar</Button>
                </center>
            </Card.Footer>
        </Card>
    </Container>
}

export default AddVehicle;