import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleUser } from '@fortawesome/free-solid-svg-icons'
import { Button, Col, Form, Row } from 'react-bootstrap';
import { useMutation, useQuery } from 'react-query';
import api from '../store/helpers/api';
import { useForm } from "react-hook-form";
import Swal from 'sweetalert2';
import { connect } from 'react-redux';
import PropTypes from 'prop-types'
import { logout } from '../store/actions/auth';

Date.prototype.toDateInputValue = (function () {
    var local = new Date(this);
    local.setMinutes(this.getMinutes() - this.getTimezoneOffset());
    return local.toJSON().slice(0, 10);
});

function Profile({ logout }) {
    const { status, data, error } = GetProfile();
    const { register, handleSubmit } = useForm();
    const { mutate, isLoading } = useMutation((values) => updatePerson(values), { onSuccess: () => Swal.fire("Atualizado com sucesso", "", "success"), onError: (error) => Swal.fire("Erro na atualização", error.message, "error") })

    function GetProfile(props) {
        return useQuery("GetProfile", async () => {
            const { data } = await api.getData("auth", {})
            return data;
        });
    }

    function updatePerson(values) {
        return api.patchData("users", values)
    }

    return <>
        {status === "loading" ? (
            "Loading..."
        ) : status === "error" ? (
            <span>Error: {error.message}</span>
        ) : (
            <>
                <Row style={{ width: "100%", padding: "3rem", justifyContent: "center", height: "fit-content" }}>
                    <Col lg={4} style={{ fontSize: "10rem", alignItems: "center", justifyContent: "center", display: "flex", paddingBottom: "2rem" }}>
                        <FontAwesomeIcon icon={faCircleUser} />
                    </Col>
                    <Col lg={4} style={{ dispaly: "flex", justifyContent: "center" }}>
                        <Form>
                            <Form.Group className="mb-3">
                                <Form.Label>Nome:</Form.Label>
                                <Form.Control type="text" placeholder="user" defaultValue={data.name} {...register("name")} />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Email:</Form.Label>
                                <Form.Control type="email" placeholder="user@example.com" defaultValue={data.email} disabled />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label>Data de nascimento:</Form.Label>
                                <Form.Control type="date" defaultValue={new Date(data.date).toDateInputValue()} {...register("date")} />
                            </Form.Group>
                            <center>
                                <Button disable={isLoading} onClick={handleSubmit(mutate)} variant="primary" style={{ width: "100%", marginTop: "2rem" }}>Guardar</Button>
                            </center>
                        </Form>
                    </Col>
                    <Row style={{ width: "100%", padding: "3rem", justifyContent: "center", height: "fit-content" }}>
                        <Button onClick={logout} variant="danger" style={{ width: "fit-content", margin: "1rem", height: "fit-content" }}>Terminar Sessão</Button>
                    </Row>
                </Row>
            </>
        )
        }
    </>
}

Profile.propTypes = {
    auth: PropTypes.object,
    logout: PropTypes.func,
}

function mapStateToProps(state) {
    return {
        auth: state.auth
    }
}

function mapDispatchToProp(dispatch) {
    return {
        logout() {
            const action = logout()
            dispatch(action)
        }
    }
}

export default connect(mapStateToProps, mapDispatchToProp)(Profile)