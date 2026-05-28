import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";

function AdminDashboard() {

    return (

        <div>

            <Navbar />

            <div className="p-10">

                <h1 className="text-4xl font-bold mb-10">
                    ADMIN DASHBOARD
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                    <Link
                        to="/admin/products"
                        className="shadow-lg p-10 rounded-lg text-center hover:shadow-2xl transition"
                    >

                        <h2 className="text-2xl font-bold">
                            Manage Products
                        </h2>

                    </Link>

                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;