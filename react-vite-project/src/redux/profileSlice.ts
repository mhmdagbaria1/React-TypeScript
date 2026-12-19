import { createSlice,type PayloadAction } from "@reduxjs/toolkit";
import type Post from "../models/post/Post";
import type PostComment from "../models/PostComment/PostComment"

interface ProfileState {
    posts: Post[]
}

const initialState: ProfileState = {
    posts: []
}

export const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        init: (state, action: PayloadAction<Post[]>) => {
            state.posts = action.payload
        },
        newPost: (state, action: PayloadAction<Post>) => {
            state.posts = [ action.payload, ...state.posts ]
        },
        remove: (state, action: PayloadAction<{id: string}>) => {
            state.posts = state.posts.filter(p => p.id !== action.payload.id)
        },
        update: (state, action: PayloadAction<Post>) => {
            const index = state.posts.findIndex(p => p.id === action.payload.id)
            if (index > -1) {
                state.posts[index] = action.payload
            }
        },
        addComment: (state, action: PayloadAction<PostComment>) => {
            state.posts.find(p => p.id === action.payload.postId)?.comments.push(action.payload)
        },
        removeComment: (state, action: PayloadAction<{ id: string, postId: string }>) => {
            const post = state.posts.find(p => p.id === action.payload.postId)
            if (post) {
                post.comments = post.comments.filter(c => c.id !== action.payload.id)
            }
        }

    }
})

export const { init, newPost, remove, update, addComment, removeComment } = profileSlice.actions

export default profileSlice.reducer