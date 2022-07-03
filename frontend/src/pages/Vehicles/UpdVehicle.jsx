import { Button, Card, Container, Form } from "react-bootstrap";
import { useQuery } from "react-query";
import api from "../../store/helpers/api";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import Swal from 'sweetalert2';

function UpdVehicle() {
    const { id } = useParams();
    const tipos = GetVehiclesType();
    const { status, data, error } = GetVehicle();
    const { register, handleSubmit, formState: { errors } } = useForm();
    let navigate = useNavigate();

    function GetVehiclesType() {
        return useQuery("vehicleType", async () => {
            const { data } = await api.getData("vehicleType", {})
            return data;
        });
    }

    function GetVehicle() {
        return useQuery(["vehicleById", id], async () => {
            const { data } = await api.getData("vehicles/" + id, {})
            return data;
        });
    }

    const onSubmit = dataForm => {
        api.patchData("vehicles/" + id, dataForm)
            .then(() => navigate("/vehicles"))
            .catch(alert)
    };

    function deleteVehicle() {
        Swal.fire({
            title: "Deseja remover o veículo?",
            showDenyButton: true,
            showConfirmButton: false,
            showCancelButton: true,
            denyButtonText: "SIM",
            cancelButtonText: "Não"
        }).then((result) => {
            if (result.isDenied) {
                api.delData("vehicles/" + id, {})
                    .then(() => navigate("/vehicles"))
                    .catch(alert)
            }
        })
    }

    return <Container>
        <Card>
            <Card.Header>Editar Veículo</Card.Header>
            <Card.Body>
                {
                    status === "loading" ? (
                        <h1>A carregar</h1>
                    ) : status === "error" ? (
                        <span>Error: {error.message}</span>
                    ) : <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tipo:</Form.Label>
                            <Form.Select defaultValue={data.tipo._id} disabled>
                                {
                                    tipos.data.map(t => <option value={t._id}>{t.nome}</option>)
                                }
                            </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Número do Quadro:</Form.Label>
                            <Form.Control value={data.nQuadro} disabled />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Estado:</Form.Label>
                            <Form.Select defaultValue={data.estado} {...register("estado", { required: true })}>
                                <option disabled>Seleccionar um estado</option>
                                <option value="Disponível">Disponível</option>
                                <option value="Ocupada" disabled>Ocupada</option>
                                <option value="Avariada">Avariada</option>
                            </Form.Select>
                            <span className="form-feedback">
                                {errors.tipo?.type === 'required' && "É obrigatório seleccionar um tipo"}
                            </span>
                        </Form.Group>
                    </Form>
                }
            </Card.Body>
            <Card.Footer>
                <center>
                    <Button onClick={handleSubmit(onSubmit)} type="submit">Guardar</Button>
                    {" "}
                    <Button variant="danger" onClick={deleteVehicle}>Remover</Button>
                </center>
            </Card.Footer>
        </Card>
    </Container>
}

export default UpdVehicle;