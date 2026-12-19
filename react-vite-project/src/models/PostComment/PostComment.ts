import type User from "../user/User";
import type PostCommentDraft from "./PostCommentDraft";

export default interface PostCommment extends PostCommentDraft
{
    id:string,
    postId:string,
    userId:string,
    createdAt:string,
    updatedAt:string,
    user:User
}