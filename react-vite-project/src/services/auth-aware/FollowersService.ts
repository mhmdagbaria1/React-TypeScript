
import type User from "../../models/user/User";
import AuthAware from "./AuthAware";
export default class FollowersService  extends AuthAware{
    async getFollowers():Promise<User[]>
    {
        const response=await this.axiosInstance.get<User[]>(`${import.meta.env.VITE_REST_SERVER_URL}/follows/followers`)
        return response.data;
    }
}



