import { useEffect, useState, type PropsWithChildren } from "react"
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { SocketDispatcherContext } from "./SocketDispatcherContext"
import {io} from "socket.io-client";
import { newPost } from "../../../redux/profileSlice";
import { indicateNewContent } from "../../../redux/feedSlice";
import { follow, unfollow } from "../../../redux/followingSlice";
import { followRemoved, newFollower } from "../../../redux/followersSlice";
import {v4} from "uuid";
import useUserId from "../../../hooks/useUserId";




export default function SocketDispatcher(props: PropsWithChildren)
{
     const { children } = props

    const dispatch = useAppDispatch()

    const [ clientId ] = useState<string>(v4())

  const userId=useUserId();

    const following = useAppSelector(state => state.following.following)

    useEffect(() => {
        if (!userId) return;
        const socket = io(import.meta.env.VITE_SOCKET_SERVER_URL) 

        socket.onAny((eventName, payload) => {
            if(payload.from === clientId) return;
            switch(eventName) {
                case 'new-post':
                    console.log(payload.post.userId)
                    console.log(following)
                    console.log('following: ', following.findIndex(f => f.id === payload.post.userId))
                    if (userId === payload.post.userId) {
                        dispatch(newPost(payload.post))
                    } else if (following.findIndex(f => f.id === payload.post.userId) > -1) {
                        dispatch(indicateNewContent())
                    }
                    break;
                case 'new-follow':
                    if(userId === payload.follower.id) {
                        dispatch(follow(payload.followee))
                        dispatch(indicateNewContent())
                    } else if(userId === payload.followee.id) {
                        dispatch(newFollower(payload.follower))
                    }
                    break;
                case 'new-unfollow':
                    if(userId === payload.follower.id) {
                        dispatch(unfollow(payload.followee))
                    } else if(userId === payload.followee.id) {
                        dispatch(followRemoved(payload.follower))
                    }
                    break;
            }
        })

        return () => {
            socket.disconnect()
        }
    }, [ dispatch, clientId, following, userId ])

    return (
        <SocketDispatcherContext value={{clientId}}>
            {children}
        </SocketDispatcherContext>
    )
}
