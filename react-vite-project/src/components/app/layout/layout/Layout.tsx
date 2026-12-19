import { useContext } from 'react';
import { AuthContext } from '../../../auth/login/auth/AuthContext';
import Login from '../../../auth/login/Login';
import SignUp from '../../../auth/login/Sign Up/SignUp';
import Followers from '../followers/Followers';
import Following from '../following/Following';
import Footer from '../footer/Footer';
import Header from '../header/Header';
import Main from '../main/Main';
import './Layout.css';


export default function Layout()
{
     const { jwt } = useContext(AuthContext)!
    const isLoggedIn = !!jwt
    return(
        <div className='Layout'>
            {isLoggedIn && <>
            <header id='aa'>
                <Header/>
            </header>

            <aside id='bb'>
                <Following/>
            </aside>

            <aside id='gg'>
                <Followers/>
            </aside>
            <main id='main'>
                <Main/>
            </main>

            <footer id='footer'>
                <Footer/>
            </footer>
                </>}
                {!isLoggedIn && <>
                 <Login/>
                 <SignUp/>
                
            </>}
            
        </div>

    )
}