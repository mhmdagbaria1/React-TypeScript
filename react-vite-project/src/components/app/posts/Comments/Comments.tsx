import type PostComment from '../../../../../src/models/PostComment/PostComment'
import Comment from '../Comment/Comment'
import NewComment from '../NewComment/NewComment'
import './Comments.css'

interface CommentsProps {
    comments: PostComment[],
    postId: string
}
export default function Comments(props: CommentsProps) {

    const { comments, postId } = props
    return (
        <div className='Comments'>
            <NewComment 
                postId={postId}
            />
            {comments.map(comment => <Comment 
                                        key={comment.id}
                                        comment={comment}
                                    />)}
        </div>
    )
}