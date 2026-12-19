import type PostDraft from '../../../../models/post/PostDraft';
import './NewPost.css';
import { useForm } from 'react-hook-form'
import SpinnerButton from '../../common/spinnerButton/SpinnerButton';
import { useAppDispatch } from '../../../../redux/hooks';
import { newPost } from '../../../../redux/profileSlice';
import useService from '../../../../hooks/useService';
import ProfileService from '../../../../services/auth-aware/ProfileService';
import extractErrors from '../../../../utils/errorExtractor';
import {toast,ToastContainer} from 'react-toastify';

export default function NewPost() {
    const { register, handleSubmit, formState,reset } = useForm<PostDraft>()
    const dispatch=useAppDispatch();
      const profileService = useService(ProfileService);

    async function submit(draft: PostDraft) {

        try {
            const post = await profileService.create(draft)
            reset()
            dispatch(newPost(post));
        } catch (e) {
            toast(extractErrors(e))
            
        }
    }

    return (
        <div className='NewPost'>
            <form onSubmit={handleSubmit(submit)}>
                <input type='text' placeholder='Title your post...'{...register('title', 
                { 
                    required: {value:true, message:"Title is a required field"},
                    minLength:{value:1,message:"Title must be longer than 10"} 
                })} />

                <span className='form-error'>{formState.errors.title?.message}</span>

                <textarea placeholder='your post body..'{...register('body', 
                    {
                        required: {value:true, message:"Body is a required field"},
                        minLength:{value:20,message:"Body must be longer than 20"} 
                    })}></textarea>
                <span className='form-error'>{formState.errors.body?.message}</span>

                <SpinnerButton
                                isSubmitting={formState.isSubmitting}
                                buttonText='Add Post'
                                spinnerText='saving Post to database....'
                                />
            </form>
            <ToastContainer toastStyle={{backgroundColor:"crimson",color:"white"}}/>
        </div>
    )
}