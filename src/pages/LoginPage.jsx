import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import { loginUser } from "../services/authService";

function LoginPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        username: "",

        password: ""
    });

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });

        setError("");
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        // VALIDATION
        if (
            formData.username.trim() === ""
        ) {

            setError("Username is required");

            return;
        }

        if (
            formData.password.trim() === ""
        ) {

            setError("Password is required");

            return;
        }

        try {

            setLoading(true);

            const data =
                await loginUser(
                    formData.username,
                    formData.password
                );

            // SAVE AUTH DATA
            localStorage.setItem(
                "token",
                data.token
            );

            localStorage.setItem(
                "username",
                data.username
            );

            localStorage.setItem(
                "role",
                data.role
            );

            localStorage.setItem(
                "userId",
                data.userId
            );

            // ADMIN
            if (data.role === "ADMIN") {

                navigate("/admin");

            } else {

                navigate("/");
            }

        } catch (error) {

            console.log(error);

            if (error.response?.data?.message) {

                setError(
                    error.response.data.message
                );

            } else {

                setError("Login Failed");
            }

        } finally {

            setLoading(false);
        }
    };

    return (

        <div>

            <Navbar />

            <div className="flex justify-center items-center h-[80vh]">

                <form
                    onSubmit={handleSubmit}
                    className="w-[400px] shadow-lg p-8 rounded-lg"
                >

                    <h1 className="text-4xl font-bold mb-6 text-center">
                        Login
                    </h1>

                    {
                        error && (

                            <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
                                {error}
                            </div>
                        )
                    }

                    <input
                        type="text"
                        name="username"
                        placeholder="Username"
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full border p-3 mb-4"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full border p-3 mb-6"
                    />

                    <button
                        disabled={loading}
                        className="bg-black text-white w-full p-3 rounded"
                    >

                        {
                            loading
                                ? "Logging in..."
                                : "Login"
                        }

                    </button>

                    <p className="mt-5 text-center">

                        New User?{" "}

                        <span
                            onClick={() => navigate("/register")}
                            className="text-blue-600 cursor-pointer"
                        >
                            Signup
                        </span>

                    </p>

                </form>

            </div>

        </div>
    );
}

export default LoginPage;