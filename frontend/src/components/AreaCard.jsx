import imgArea from '../files/globe-solid.png';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronRight, faPen, faEraser } from '@fortawesome/free-solid-svg-icons';
import '../styles/areas.css';
import { useState } from 'react';
import api from "../store/helpers/api";
import { useQuery } from "react-query";
import { useNavigate } from 'react-router-dom';


function AreaCard(props){
    let navigate = useNavigate();
    const [displaySubCard, setDisplaySubCard] = useState(false);

    function openCloseTask(task){
        setDisplaySubCard(!task);
    }


    return <div key={props.areaInfo._id} className="area-card">
                <div className="area-card-img">
                    <img src={imgArea} alt="Area" />
                </div>
                <div className="area-card-name">
                    <span>Nome: </span>
                    <span className="area-card-text">{props.areaInfo.name}</span>
                </div>
                <div className="area-card-price">
                    <span>Preço: </span>
                    <span className="area-card-text">{props.areaInfo.price}€</span>
                </div>
                <div className={displaySubCard ? 'area-card-btn open' : 'area-card-btn close'}>
                    <button onClick={()=>openCloseTask(displaySubCard)}><FontAwesomeIcon icon={faChevronRight} /></button>
                    <div style={{display: displaySubCard ? 'flex' : 'none' }}>
                        <button className="area-card-btn-spec update" onClick={(e)=>{navigate('/areas/' + props.areaInfo._id)}}>
                            <FontAwesomeIcon icon={faPen} />
                            <span className="labels">Atualizar</span>
                        </button>
                        <button className="area-card-btn-spec delete" onClick={(e)=>{props.deleteArea(props.areaInfo._id)}}>
                            <FontAwesomeIcon icon={faEraser} />
                            <span className="labels">Eliminar</span>
                        </button>
                    </div>
                </div>
            </div>
}

export default AreaCard;