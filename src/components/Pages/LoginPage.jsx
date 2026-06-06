import { useState } from "react"
import { userActions } from "../../slice/userSlice"
import { useDispatch, useSelector } from "react-redux"
import Input from "../formElements/Input"
import { useNavigate } from "react-router-dom"
// import { useEffect } from "react"
// import Navbar from "./Navbar"

const LoginPage = () => {
    const dispatch = useDispatch();
    const { isLoading, error, user } = useSelector(
        (state) => state.auth
    );

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(userActions.loginStart());

        // Fake login (replace with API later)
        setTimeout(() => {
            if (email === "admin@gmail.com" && password === "123456") {
                dispatch(userActions.loginSuccess({ email }));
                navigateHandler();
            } else {
                dispatch(userActions.loginFailure("Invalid email or password"));
            }
        }, 1000);
    };

    const navigate = useNavigate();
    //      useEffect(() => {
    //     if (user) {
    //       navigate("/landingPage");
    //     //   navigate("/product")
    //     }
    //   }, [user, navigate]);



    const navigateHandler = () => {
        navigate('/landingPage');
    }

    return (
        <>
            <div className="login-container">
                <h2 className="login-title mb-6">Welcome to Pk's Vegetable Cart</h2>
                <form className="login-card" onSubmit={handleSubmit}>
                    <Input label="Email"
                        placeHolder="Please Enter Email Id"
                        value={email}
                        onChange={setEmail}
                        type="email" />
                    <Input label="Password"
                        value={password}
                        placeHolder="Please Enter correct password"
                        onChange={setPassword}
                        type="password" />
                    {error && <p style={{ color: "red" }}>{error}</p>}
                    <div className=" pl-5">
                        <button className="btn btn-primary btn-auto" type="submit" disabled={isLoading} >
                            {isLoading ? "Logging in..." : "Login"}
                        </button>

                    </div>
                </form>
            </div>
        </>
    )
}

export default LoginPage;