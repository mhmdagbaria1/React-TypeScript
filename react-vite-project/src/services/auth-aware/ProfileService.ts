
import type Post from "../../models/post/Post"
import type PostDraft from "../../models/post/PostDraft"
import AuthAware from "./AuthAware"

export default class ProfileService extends AuthAware {
    static getprofile() {
        throw new Error('Method not implemented.')
    }
    async getProfile(): Promise<Post[]> {
        const response = await this.axiosInstance.get<Post[]>(`${import.meta.env.VITE_REST_SERVER_URL}/profile`)
        return response.data
    }
    async remove(id:string):Promise<boolean>{
         const response = await this.axiosInstance.delete<boolean>(`${import.meta.env.VITE_REST_SERVER_URL}/profile/${id}`)
        return response.data
    }
    async create(draft:PostDraft):Promise<Post>{
        const response = await this.axiosInstance.post<Post>(`${import.meta.env.VITE_REST_SERVER_URL}/profile`,draft)
        return response.data

    }
    async edit(id:string,draft:PostDraft):Promise<Post>
    {
        const response = await this.axiosInstance.patch<Post>(`${import.meta.env.VITE_REST_SERVER_URL}/profile/${id}`,draft)
        return response.data

    }
     async getPost(id:string): Promise<Post> {
        const response = await this.axiosInstance.get<Post>(`${import.meta.env.VITE_REST_SERVER_URL}/profile/${id}`)
        return response.data
    }
}

