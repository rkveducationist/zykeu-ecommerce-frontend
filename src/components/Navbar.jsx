import { Link, useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();

    const username =
        localStorage.getItem("username");

    const role =
        localStorage.getItem("role");

    const handleLogout = () => {

        localStorage.clear();

        navigate("/login");
    };

    return (

        <nav className="bg-black text-white p-5 flex justify-between items-center">

            <Link
                to="/"
                className="text-4xl font-bold"
            >
                Zykeu Store
            </Link>

            <div className="flex gap-5 items-center">

                {
                    username ? (

                        <>

                            <p>
                                Hi {username}
                                {" "}
                                ({role})
                            </p>

                            {
                                role === "ADMIN" && (

                                    <Link to="/admin">
                                        Dashboard
                                    </Link>
                                )
                            }

                            {
                                role === "USER" && (

                                    <>

                                        <Link to="/cart">
                                            Cart
                                        </Link>

                                        <Link to="/orders">
                                            Orders
                                        </Link>

                                    </>
                                )
                            }

                            <button
                                onClick={handleLogout}
                                className="bg-red-500 px-5 py-2 rounded"
                            >
                                Logout
                            </button>

                        </>

                    ) : (

                        <>

                            <Link to="/login">
                                Login
                            </Link>

                            <Link to="/register">
                                Register
                            </Link>

                        </>
                    )
                }

            </div>

        </nav>
    );
}

export default Navbar;