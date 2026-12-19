import { useState } from "react"
import type PostCommment from "../../../../models/PostComment/PostComment"
import "./Comment.css"
import useUserId from "../../../../hooks/useUserId"
import useService from "../../../../hooks/useService"
import CommentsService from "../../../../services/auth-aware/CommentsService"
import { useAppDispatch } from "../../../../redux/hooks"
import { removeComment as removeProfileComment } from "../../../../redux/profileSlice"
import { removeComment as removeFeedComment } from "../../../../redux/feedSlice"
import SpinnerButton from "../../common/spinnerButton/SpinnerButton"
import DeleteMe from "../../../../utils/DeleteMe"
import { toast } from "react-toastify"
import extractErrors from "../../../../utils/errorExtractor"

interface CommentProps {
    comment: PostCommment;
}

export default function Comment(props: CommentProps) {
    const { comment: { id, postId, userId, body, createdAt, user: { id: authorUserId, name } } } = props
    const currentUserId = useUserId()
    const isAllowedDelete = Boolean(currentUserId && currentUserId === (userId || authorUserId))
    const [isDeleting, setIsDeleting] = useState<boolean>(false)
    const commentsService = useService(CommentsService)
    const dispatch = useAppDispatch()

    async function handleDelete() {
        await DeleteMe({
            confirmMessage: "are you want to delete this comment ?",
            setIsDeleting,
            onDelete: async () => {
                await commentsService.remove(id)
                dispatch(removeProfileComment({ id, postId }))
                dispatch(removeFeedComment({ id, postId }))
            },
            onError: (e) => toast(extractErrors(e)),
        })
    }

    return (
        <div className="Comment">
            <div className="by-line">by{name} at {(new Date(createdAt)).toLocaleDateString()}</div>
            <div>{body}</div>
            {isAllowedDelete && (
                <div className="comment-actions">
                    <SpinnerButton
                        isSubmitting={isDeleting}
                        buttonText="Delete"
                        spinnerText="deleting..."
                        onClick={handleDelete}
                    />
                </div>
            )}
        </div>
    )
}
