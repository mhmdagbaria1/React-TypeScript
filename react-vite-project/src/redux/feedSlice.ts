import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type Post from "../models/post/Post";

interface FeedState {
    posts: Post[]
    isNewConent: boolean
}

const initialState: FeedState = {
    posts: [],
    isNewConent: false
}

export const feedSlice = createSlice({
    name: 'feed',
    initialState,
    reducers: {
        init: (state, action: PayloadAction<Post[]>) => {
            state.posts = action.payload
            state.isNewConent = false
        },
        addComment: (state, action: PayloadAction<Post["comments"][number]>) => {
            state.posts.find(p => p.id === action.payload.postId)?.comments.push(action.payload)
        },
        removeComment: (state, action: PayloadAction<{ id: string, postId: string }>) => {
            const post = state.posts.find(p => p.id === action.payload.postId)
            if (post) {
                post.comments = post.comments.filter(c => c.id !== action.payload.id)
            }
        },
        indicateNewContent: (state) => {
            state.isNewConent = true
        }

    }
})

export const { init, removeComment, indicateNewContent } = feedSlice.actions

export default feedSlice.reducer