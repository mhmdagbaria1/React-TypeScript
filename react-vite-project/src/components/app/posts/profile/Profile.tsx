import { useEffect } from 'react'
import profileService from '../../../../services/auth-aware/ProfileService'
import './Profile.css'
import Postbodd from '../postbodd/Postbodd'
import NewPost from '../new/NewPost'
import Spinner from '../../common/Spinner'
import { useAppSelector ,useAppDispatch} from '../../../../redux/hooks'
import { init } from '../../../../redux/profileSlice'
import useService from '../../../../hooks/useService'
import { toast, ToastContainer } from 'react-toastify'
import extractErrors from '../../../../utils/errorExtractor'


export default function Profile() {

    
    const profile=useAppSelector(state=>state.profile.posts)
     const dispatch = useAppDispatch()
      const ProfileService = useService(profileService)




            useEffect(() => {
                document.title = 'Profile'
        }, [])
    useEffect(() => {
        (async() => {
            try{
                if(profile.length === 0) {
                    const profile = await ProfileService.getProfile()
                    dispatch(init(profile))
                }

            }catch (e) {
                 toast(extractErrors(e))
            }
        })()
    }, [ dispatch, profile.length, ProfileService ])


    return (
        <div className='Profile'>

            {profile.length===0 &&<Spinner/>}
            {profile.length>0&&<>


            <NewPost/>
           
                {profile.map(post => 
                <Postbodd 
                key={post.id} 
                post={post} 
                isAllowedAction={true}
               
                />)}
          
            </>}
             <ToastContainer toastStyle={{backgroundColor:"crimson",color:"white"}}/>
        </div>
    )
}




