import { useNavigate } from 'react-router-dom';
import type Post from '../../../../models/post/Post';
import Comments from '../Comments/Comments';
import './Postbodd.css';
import SpinnerButton from '../../common/spinnerButton/SpinnerButton';
import { useState } from 'react';
import { useAppDispatch } from '../../../../redux/hooks';
import { remove } from '../../../../redux/profileSlice';
import useService from '../../../../hooks/useService';
import profileService from '../../../../services/auth-aware/ProfileService'
import DeleteMe from '../../../../utils/DeleteMe';

interface Postbodd{
    post:Post,
    isAllowedAction:boolean,
}
export default function Postbodd(props:Postbodd)
{
    const {id,title,body,user,createdAt,comments}=props.post;
    const{isAllowedAction}=props;
    const[isDeleting,setisDeleting]=useState<boolean>(false);

    const dispatch=useAppDispatch();
      const ProfileService = useService(profileService);

   async function Deleteme()
    {
        await DeleteMe({
            confirmMessage: "are you want to delete this post ?",
            setIsDeleting: setisDeleting,
            onDelete: async () => {
                await ProfileService.remove(id);
                dispatch(remove({id}))
            },
            onError: (e) => alert(e),
        })
    }
    
    const navigate=useNavigate();
    function editMe()
    {
        navigate(`/Profile/EditPost/${id}`)

    }
    return(
        <div className='Postbodd'>
            <div className='title'>
                {title}
                </div>
                <div className='by-line'>
                    by {user.name} at     {(new Date(createdAt)).toLocaleDateString()}
                </div>
                <div className='body'>
                {body}
                </div>
                
                {isAllowedAction&&<div>
                <SpinnerButton
                                                isSubmitting={isDeleting}
                                                buttonText='Delete'
                                                spinnerText='deleteing from database....'
                                                onClick={Deleteme}
                                                />
                <button onClick={editMe}>Edit</button>
                </div>}
                <Comments comments={comments}
              
                postId={id}
                />
        </div>
    )
}