import axios from "axios"
import { BASE_URL } from "../utils/constants"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addFeed } from "../utils/feedSlice"
import UserCard from "./UserCard"

const Feed = () => {
    const dispatch = useDispatch();
    const feed = useSelector((store) => store.feed);

    const getFeed = async () => {
        if(feed) return;
        try {
            const res = await axios.get(`${BASE_URL}/feed`, {
                withCredentials: true
            })
            dispatch(addFeed(res.data))
        } catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        getFeed();
    }, []);

    if(!feed || feed.length === 0) {
        // console.log(friends)
        return (
            <div className="flex justify-center">
                <p>No feed yet</p>
            </div>
        )
    }

    return (
        <div className="text-center my-5">
            <h1>Feed</h1>
            {( feed && 
                <div className="flex justify-center my-10">
                    <UserCard key={feed[0]._id} userData={feed[0]} showButtons="feed"/>
                </div>
            )}
        </div>
    ) 
}

export default Feed;