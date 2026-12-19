import type PostCommment from "../PostComment/PostComment";
import type User from "../user/User";
import type PostDraft from "./PostDraft";

export default interface Post extends PostDraft
{
    id:string,
    userId:string,
    imageUrl:string,
    createdAt:string,
    updatedAt:string,
    comments:PostCommment[],
    user:User

}