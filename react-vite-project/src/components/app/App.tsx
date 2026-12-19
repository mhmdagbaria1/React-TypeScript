
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Layout from './layout/layout/Layout'
import { Provider as Redux } from 'react-redux'
import store from '../../redux/store'
import Auth from '../auth/login/auth/Auth'
import SocketDispatcher from '../socket.io/socket-dispatcher/SocketDispatcher'


function App() {

  return (
    <div className='App'>
    <BrowserRouter>
    <Redux store={store}>
      <Auth>
        <SocketDispatcher>
      <Layout/>
      </SocketDispatcher>
      </Auth>
      </Redux>
      </BrowserRouter>
    </div>
  )
}

export default App
