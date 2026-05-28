import { useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import { registerUser } from "../services/authService";

function RegisterPage() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({

        username: "",

        password: "",

        role: "USER"
    });

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });

        setError("");

        setSuccess("");
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");

        // FRONTEND VALIDATION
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

        if (
            formData.username.length < 3
        ) {

            setError(
                "Username must be at least 3 characters"
            );

            return;
        }

        if (
            formData.password.length < 4
        ) {

            setError(
                "Password must be at least 4 characters"
            );

            return;
        }

        try {

            setLoading(true);

            await registerUser(formData);

            setSuccess(
                "Registration Successful"
            );

            setFormData({

                username: "",

                password: "",

                role: "USER"
            });

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } catch (error) {

            console.log(error);

            if (error.response?.data?.message) {

                setError(
                    error.response.data.message
                );

            } else {

                const errors =
                        error.response?.data;

                if (errors) {

                    const firstError =
                            Object.values(errors)[0];

                    setError(firstError);

                } else {

                    setError(
                        "Registration Failed"
                    );
                }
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
                        Register
                    </h1>

                    {/* ERROR */}
                    {
                        error && (

                            <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
                                {error}
                            </div>
                        )
                    }

                    {/* SUCCESS */}
                    {
                        success && (

                            <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
                                {success}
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
                        className="w-full border p-3 mb-4"
                    />

                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        className="w-full border p-3 mb-6"
                    >

                        <option value="USER">
                            USER
                        </option>

                        <option value="ADMIN">
                            ADMIN
                        </option>

                    </select>

                    <button
                        disabled={loading}
                        className="bg-black text-white w-full p-3 rounded"
                    >

                        {
                            loading
                                ? "Registering..."
                                : "Register"
                        }

                    </button>

                </form>

            </div>

        </div>
    );
}

export default RegisterPage;