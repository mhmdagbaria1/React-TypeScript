
import type PostComment from "../../models/PostComment/PostComment"
import type PostCommentDraft from "../../models/PostComment/PostCommentDraft"
import AuthAware from "./AuthAware"

export default class CommentsService extends AuthAware {
    async add(postId: string, draft: PostCommentDraft): Promise<PostComment> {
        const response = await this.axiosInstance.post<PostComment>(`${import.meta.env.VITE_REST_SERVER_URL}/comments/${postId}`, draft)
        return response.data
    }

    async remove(id: string): Promise<boolean> {
        const response = await this.axiosInstance.delete<boolean>(`${import.meta.env.VITE_REST_SERVER_URL}/comments/${id}`)
        return response.data
    }
}
