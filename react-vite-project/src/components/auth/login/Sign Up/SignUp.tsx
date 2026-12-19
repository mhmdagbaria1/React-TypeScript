import { useForm } from 'react-hook-form'
import './SignUp.css'
import { useContext } from 'react'
import { AuthContext } from '../auth/AuthContext'
import authService from '../../../../services/auth'

import type SignUp from '../../../../models/user/SignUp'
import extractErrors from '../../../../utils/errorExtractor'
import { toast, ToastContainer } from 'react-toastify'


export default function SignUp()
{
     const { register, handleSubmit } = useForm<SignUp>()

    const { newLogin } = useContext(AuthContext)!

    async function submit(signup: SignUp) {
        try {
            const jwt = await authService.signup(signup)
            newLogin(jwt)
        } catch (e) {
            toast(extractErrors(e))
        }
    }

    return(
        <div className='SignUp'>
             <form onSubmit={handleSubmit(submit)}>
                <input placeholder='name...' {...register('name')}/>
                <input placeholder='username...' {...register('username')}/>
                <input placeholder='password' type="password" {...register('password')}/>
                <button>Signup</button>
            </form>
            <ToastContainer toastStyle={{backgroundColor:"crimson",color:"white"}}/>
        </div>
    )
}