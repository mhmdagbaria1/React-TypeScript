import axios from "axios";
import type Login from "../models/user/Login";
import type Signup from "../models/user/SignUp";

class AuthService
{
    async login(credentials: Login):Promise<string>
    {
      const response=  await axios.post(`${import.meta.env.VITE_REST_SERVER_URL}/auth/login`,credentials)
     const {jwt}= response.data
     return jwt;
    }
    async signup(signup: Signup): Promise<string> {
    try {
        const response = await axios.post(
            `${import.meta.env.VITE_REST_SERVER_URL}/auth/signup`,
            signup
        );

        return response.data.jwt;

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.log(error.response?.data);
        }

        throw error;
    }
}

}
const authService=new AuthService();
export default authService;