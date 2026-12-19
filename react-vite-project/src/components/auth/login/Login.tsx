import { useContext } from "react";
import { useForm } from "react-hook-form";
import "./Login.css";

import type Login from "../../../models/user/Login";
import authService from "../../../services/auth";
import { AuthContext } from "./auth/AuthContext";
import { toast, ToastContainer } from "react-toastify";
import extractErrors from "../../../utils/errorExtractor";


export default function Login() {

    const {register,handleSubmit}=useForm<Login>()
     const { newLogin } = useContext(AuthContext)!

    async function submit (credentials:Login)
    {
         try {
            const jwt = await authService.login(credentials)
            newLogin(jwt)
        } catch (e) {
            toast(extractErrors(e))
        }
    }

    return (
        <div className="Login">
            <form onSubmit={handleSubmit(submit)}>
                <input placeholder='username...' {...register('username')} />
                <input placeholder='password' type="password" {...register('password')} />
                <button type="submit">Login</button>
            </form>
            <ToastContainer toastStyle={{backgroundColor:"crimson",color:"white"}}/>
        </div>
    )
}