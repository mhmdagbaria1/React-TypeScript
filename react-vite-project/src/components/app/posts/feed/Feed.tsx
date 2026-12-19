import { useEffect, useState } from 'react';
import './Feed.css';
import Postbodd from '../postbodd/Postbodd';
import Spinner from '../../common/Spinner';
import SpinnerButton from '../../common/spinnerButton/SpinnerButton';
import { useAppDispatch, useAppSelector } from '../../../../redux/hooks';
import { init } from '../../../../redux/feedSlice';
import useService from '../../../../hooks/useService';
import FeedService from '../../../../services/auth-aware/FeedService';
export default function Feed()
{
    const feed = useAppSelector(state => state.feed.posts)
    const isNewConent = useAppSelector(state => state.feed.isNewConent)

    const dispatch = useAppDispatch()
     const feedService = useService(FeedService)

    useEffect(() => {
        document.title = 'Feed'
    }, [])

    useEffect(()=>{
        (async()=>{
            try{
                if(feed.length === 0) {
                    const feed = await feedService.getFeed()
                    dispatch(init(feed))
                }
            }catch(e)
            {
                alert(e);
             }
        })()
    }, [ dispatch, feed.length,feedService ])
    const [ isReloading, setIsRealoding ] = useState<boolean>(false)

    async function reload() {
        try {
            setIsRealoding(true)
            const feed = await feedService.getFeed()
            dispatch(init(feed))
        } catch (e) {
            alert(e)
        } finally {
            setIsRealoding(false)
        }
    }

    return(
        <div className='Feed'>
            {feed.length===0&&<Spinner/>}
            {feed.length>0&&<>
            
            {isNewConent && <div className="new-content-alert">
                    your feed has updates. <SpinnerButton 
                                            onClick={reload}
                                            buttonText='Reload'
                                            spinnerText='reloading...'
                                            isSubmitting={isReloading}
                                          />
        </div>}
        {feed.map(post => <Postbodd 
                                key={post.id} 
                                post={post} 
                                isAllowedAction={false}
                                />)}
            </>}
            </div>

    )
}