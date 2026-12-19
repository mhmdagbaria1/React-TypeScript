
import type SignUp from "./SignUp";

export default interface User extends SignUp
{
    id:string,
    name:string,
   
    createdAt:string,
    updatedAt:string

}  