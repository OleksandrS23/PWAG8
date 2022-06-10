import { useNavigate } from 'react-router-dom';
import '../styles/menu.css';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowRight, faBiking, faChartLine, faGlobe, faUser } from '@fortawesome/free-solid-svg-icons'
import { Button } from 'react-bootstrap';
import { useState } from 'react';

function Menu(props) {
    const [open, setOpen] = useState(false);
    let navigate = useNavigate();

    return <div className="menu">
        <div>
            <div className='menu-item-btn'>
                <Button className="menu-btn" onClick={e => setOpen(!open)} ><FontAwesomeIcon icon={open ? faArrowLeft : faArrowRight} /></Button>
            </div>
            <div className='menu-item' onClick={e => navigate("/")}>
                <b><FontAwesomeIcon icon={faChartLine} /></b>
                {open && <span className="span-mobile">Home</span>}
            </div>
            <div className='menu-item mob-center' onClick={e => navigate("/vehicles")}>
                <b className='mob-center'><FontAwesomeIcon icon={faBiking} /></b>
                {open && <span className="span-mobile">Vehicles</span>}
            </div>
            <div className='menu-item' onClick={e => navigate("/areas")}>
                <b><FontAwesomeIcon icon={faGlobe} /></b>
                {open && <span className="span-mobile">Areas</span>}
            </div>
        </div>
        <div id="ic_profile">
            <div className='menu-item mob-profile' onClick={e => navigate("/profile")}>
                <b className='mob-profile'><FontAwesomeIcon icon={faUser} /></b>
                {open && <span className="span-mobile">Profile</span>}
            </div>
        </div>
    </div >
}

export default Menu;