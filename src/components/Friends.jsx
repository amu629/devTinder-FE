import { useEffect } from "react"
import { BASE_URL } from "../utils/constants"
import axios from "axios"
import { useDispatch, useSelector } from "react-redux"
import { addFriend } from "../utils/friendSlice"
import UserCard from "./UserCard"

const Friends = () => {
    const dispatch = useDispatch();
    const friends = useSelector((store) => store.friend)

    const getConnection = async () => {
        try {
            const res  = await axios.get(`${BASE_URL}/user/connections`, {
                withCredentials: true
            })

            dispatch(addFriend(res.data))
        } catch(err) {
            console.log(err)
        }
    }

    useEffect(() => {
        getConnection();
    }, []) 

    if(!friends || friends.length === 0) {
        // console.log(friends)
        return (
            <div className="flex justify-center">
                <p>No friend yet</p>
            </div>
        )
    }

    return (
        <div className="text-center my-5">
            <h1>Friends</h1>
            <div className="flex justify-center my-10">
                {friends.map((friend) => <UserCard key={friend._id} userData={friend} showButtons={false}/>)}
            </div>
        </div>
    ) 
}

export default Friends;