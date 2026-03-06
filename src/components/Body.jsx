import { Navigate, Outlet, useNavigate } from "react-router-dom";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useEffect } from "react";
import axios from "axios";

const Body = () => {
    const dispatch = useDispatch();
    const naviagte = useNavigate();
    const user = useSelector((store) => store.user);

    const fetchUser = async () => {
        if(user) return;
        try {
            const user = await axios.get(`${BASE_URL}/profile/view`, {
                withCredentials: true
            })

            dispatch(addUser(user.data.result));
        } catch (err) {
            if(err.status === 401) {
                naviagte("/login");
            }
        }
        
    }

    useEffect(() => {
        fetchUser();
    }, []);

    return (
        <>
            <NavBar/>
            <Outlet/>
            <Footer/>
        </>
    ) 
}

export default Body;
