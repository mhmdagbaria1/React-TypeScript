import { useNavigate, useParams } from "react-router-dom"
import "./EditPost.css"
import { useEffect, useState } from "react"
import profileService from '../../../services/auth-aware/ProfileService'
import type PostDraft from "../PostDraft"
import { useForm } from "react-hook-form"
import Spinner from "../../../components/app/common/Spinner"
import SpinnerButton from "../../../components/app/common/spinnerButton/SpinnerButton"
import { useAppDispatch, useAppSelector } from "../../../redux/hooks"
import { update } from "../../../redux/profileSlice"
import useService from "../../../hooks/useService"
import extractErrors from "../../../utils/errorExtractor"
import { toast, ToastContainer } from "react-toastify"
export default function EditPost() {
    const { id } = useParams<'id'>()
     const { register, handleSubmit, formState,reset } = useForm<PostDraft>();
      const ProfileService = useService(profileService);
    const [isReady, setIsReady] = useState<boolean>(false)
    useEffect(() => {
        document.title = 'Edit Profile'
    }, [])




     const post = useAppSelector(state => state.profile.posts.find(p => p.id === id!))
    useEffect(() => {
        (async() => {
            try {
                if (post) {
                    const { title, body } = post
                    reset({ title, body })
                    setIsReady(true)
                }
            } catch (e) {
                 toast(extractErrors(e))
            }
        })()
    }, [ post, reset ])



      const navigate = useNavigate();

      const dispatch = useAppDispatch();
      
      


        async function submit(draft: PostDraft) {
        try {
            const updatedPost = await ProfileService.edit(id!, draft)
            dispatch(update(updatedPost))
            alert('post edited successfuly')
            navigate('/profile')
        } catch (e) {
           toast(extractErrors(e))
        }
    }

    return (
        <div className="EditPost">
            {!isReady &&<Spinner/>}
            {isReady&&<><form onSubmit={handleSubmit(submit)}>
                <input type='text' placeholder='Title your post...'{...register('title', 
                { 
                    required: {value:true, message:"Title is a required field"},
                    minLength:{value:1,message:"Title must be longer than 10"} 
                })} />

                <span className='form-error'>{formState.errors.title?.message}</span>

                <textarea placeholder='your post body..'{...register('body', 
                    {
                        required: {value:true, message:"Body is a required field"},
                        minLength:{value:1,message:"Body must be longer than 20"} 
                    })}></textarea>
                <span className='form-error'>{formState.errors.body?.message}</span>
                <SpinnerButton
                                isSubmitting={formState.isSubmitting}
                                buttonText='Edit Post'
                                spinnerText='saving update Post to database....'
                                />
            </form></>}
            <ToastContainer toastStyle={{backgroundColor:"crimson",color:"white"}}/>
           
        </div>
    )
}


