import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
    const [emailId, setEmailId] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [error, setError] = useState("");
    const [isloginForm, setIsLoginForm] = useState(true);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogin = async() => {
        
        try {
            const res = await axios.post(`${BASE_URL}/login`, {
                emailId,
                password
            }, {
                withCredentials: true
            })
            dispatch(addUser(res.data.result));
            navigate("/");
        } catch (err) {
            setError(err?.response?.data?.error)
            console.log(err?.response?.data?.error);
        }
    }

    const handleSignUp = async () => {
        try {

            const res = await axios.post(`${BASE_URL}/signup`, {
                firstName,
                lastName,
                emailId,
                password
            }, {
                withCredentials: true
            })

            dispatch(addUser(res.data.data))
            navigate("/profile");

        } catch (err) {
            console.log(err)
        }
    }

    const handleLoginFormToggle = () => {
        setIsLoginForm(!isloginForm)
    }

    return (
        <div className="flex justify-center my-10">
            <div className="card w-96 bg-neutral shadow-sm">
                <div className="card-body">
                    <div className="flex justify-center">
                        <h2 className="text-3xl font-bold">{isloginForm ? "Login Form" : "Sign Up Form"}</h2>
                    </div>

                    <div>
                        <fieldset className="fieldset">
                            
                            { !isloginForm && 
                                <>
                                    <legend className="fieldset-legend">First Name</legend>
                                    <input type="text" className="input" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="firstName" />

                                    <legend className="fieldset-legend">Last Name</legend>
                                    <input type="text" className="input" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="lastName" />
                                </>
                            }

                
                            <legend className="fieldset-legend">Username</legend>
                            <input type="text" className="input" value={emailId} onChange={(e) => setEmailId(e.target.value)} placeholder="username" />

                            <legend className="fieldset-legend">Password</legend>
                            <input type="text" className="input" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="password" />
                                
                            
                        </fieldset>
                    </div>
                    {
                        error && <p className="text-red-500">{error}</p>
                    }
                    <div className="mt-6">
                        <button className="btn btn-primary btn-block" onClick={isloginForm ? handleLogin : handleSignUp}>{isloginForm ? "Login" : "Sign up"}</button>
                    </div>
                    <p className="cursor-pointer text-center my-2" onClick={handleLoginFormToggle}>{isloginForm ? "New user? Sign in" : "Existing user? Login"}</p>
                </div>
            </div>
        </div>
    ) 
}

export default Login;