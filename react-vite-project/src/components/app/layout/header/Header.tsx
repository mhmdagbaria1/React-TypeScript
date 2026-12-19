import {  NavLink } from 'react-router-dom';
import './Header.css';
import { useContext } from 'react';
import { AuthContext } from '../../../auth/login/auth/AuthContext';
 import useUsername from '../../../../hooks/useUsername';

export default function Header()
{
   const name = useUsername()
    const { logout } = useContext(AuthContext)!
    function logMeOut() {
        logout()
    }
    return(
        <div className='Header'>
            <div>
              Logo
            </div>
            <div>
            <nav>
                <NavLink to="/Profile">Profile</NavLink>
                <NavLink to="/Feed">Feed</NavLink>
            </nav>
            </div>
             <div>
                Hello {name} | <button onClick={logMeOut}>logout</button>
            </div>
        </div>
    )
}


