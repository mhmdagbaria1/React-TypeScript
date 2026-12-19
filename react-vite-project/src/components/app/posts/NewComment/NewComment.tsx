import { useForm } from 'react-hook-form'
import type PostCommentDraft from '../../../../models/PostComment/PostCommentDraft'
import './NewComment.css'

import SpinnerButton from '../../common/spinnerButton/SpinnerButton'
import { addComment } from '../../../../redux/profileSlice'
import { useAppDispatch } from '../../../../redux/hooks'
import useService from '../../../../hooks/useService'
import CommentsService from '../../../../services/auth-aware/CommentsService'
import { toast, ToastContainer } from 'react-toastify'
import extractErrors from '../../../../utils/errorExtractor'

interface NewComment {
    postId:string,
   
}
export default function NewComment(props: NewComment) {
     const { postId } = props

    const { register, handleSubmit, reset, formState } = useForm<PostCommentDraft>()

    const dispatch=useAppDispatch()
    const commentsService = useService(CommentsService)

    async function submit(draft: PostCommentDraft) {
        try {
            const newComment = await commentsService.add(postId, draft)
            dispatch(addComment(newComment))
            reset()
        } catch (e) {
             toast(extractErrors(e))
        }
    }

    return (
        <div className='NewComment'>
            <form onSubmit={handleSubmit(submit)}>
                <textarea placeholder='add your comment...' {...register('body', {
                    required: {
                        value: true,
                        message: 'Comment is a required field'
                    },
                    minLength: {
                        value: 1,
                        message: 'Comment must be longer than 20 chars'
                    }
                })}></textarea>
                <SpinnerButton
                isSubmitting={formState.isSubmitting}
                buttonText='Add Comment'
                spinnerText='saving comment to database....'
                />
                

                
                
                
            </form>
            <ToastContainer toastStyle={{backgroundColor:"crimson",color:"white"}}/>
        </div>
    )
}