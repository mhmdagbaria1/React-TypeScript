import { Route, Routes } from "react-router-dom";
import Profile from "../../posts/profile/Profile";
import Feed from "../../posts/feed/Feed"
import NotFound from "../layout/not-found/NotFound";
import EditPost from "../../../../models/post/edit/EditPost";
export default function Main()
{
    return(
        <Routes>
            <Route path="/" element={<Profile/>}/>
            <Route path="/Profile" element={<Profile/>}/>
            <Route path="/Profile/EditPost/:id" element={<EditPost/>}/>
            <Route path="/Feed" element={<Feed/>}/>
            <Route path="*" element={<NotFound/>}/>
        </Routes>
    )
}