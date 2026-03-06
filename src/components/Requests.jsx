import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addRequest } from "../utils/requestSlice";
import axios from "axios";
import { BASE_URL } from "../utils/constants";
import UserCard from "./UserCard";

const Requests = () => {
    const dispatch = useDispatch();
    const requests = useSelector((store) => store.request)

    const getConnection = async () => {
        try {
            const res  = await axios.get(`${BASE_URL}/user/requests`, {
                withCredentials: true
            })

            dispatch(addRequest(res.data.data))
        } catch(err) {
            console.log(err)
        }
    }

    useEffect(() => {
        getConnection();
    }, []) 

    if(!requests || requests.length === 0) {
        // console.log(friends)
        return (
            <div className="flex justify-center">
                <p>No request yet</p>
            </div>
        )
    }

    return (
        <div className="text-center my-5">
            <h1>Requests</h1>
            <div className="flex justify-center my-10">
                {requests.map((request) => {
                    const { firstName, lastName, photoUrl, age, gender, about } =
                        request.fromUserId;
                    const _id = request._id;
                    return <UserCard key={request._id} userData={{_id, firstName, lastName, photoUrl, age, gender, about}} showButtons="request"/>
                })}
            </div>
        </div>
    )
}

export default Requests;