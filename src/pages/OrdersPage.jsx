import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import { getOrders } from "../services/orderService";

function OrdersPage() {

    const navigate = useNavigate();

    const [orders, setOrders] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const userId =
        localStorage.getItem("userId");

    useEffect(() => {

        const token =
            localStorage.getItem("token");

        if (!token) {

            navigate("/login");

            return;
        }

        fetchOrders();

    }, []);

    const fetchOrders = async () => {

        try {

            const data =
                await getOrders();

            setOrders(data);

        } catch (error) {

            console.log(error);

        } finally {

            setLoading(false);
        }
    };

    if (loading) {

        return <p>Loading Orders...</p>;
    }

    return (

        <div>

            <Navbar />

            <div className="p-10">

                <h1 className="text-4xl font-bold mb-8">
                    My Orders
                </h1>

                {
                    orders.length === 0
                        ? (
                            <p>
                                No Orders Found
                            </p>
                        )
                        : (
                            <div className="space-y-8">

                                {
                                    orders.map((order) => (

                                        <div
                                            key={order.id}
                                            className="border rounded-lg p-6 shadow"
                                        >

                                            <div className="mb-4">

                                                <h2 className="text-2xl font-bold">
                                                    Order #
                                                    {order.id}
                                                </h2>

                                                <p>
                                                    Status:
                                                    {" "}
                                                    <span className="font-semibold">
                                                        {order.status}
                                                    </span>
                                                </p>

                                                <p>
                                                    Total:
                                                    {" "}
                                                    ₹ {order.totalAmount}
                                                </p>

                                                <p>
                                                    Date:
                                                    {" "}
                                                    {
                                                        order.orderDate
                                                    }
                                                </p>

                                            </div>

                                            <div className="space-y-4">

                                                {
                                                    order.items.map((item) => (

                                                        <div
                                                            key={item.id}
                                                            className="border p-4 rounded"
                                                        >

                                                            <h3 className="text-xl font-bold">
                                                                {
                                                                    item.productName
                                                                }
                                                            </h3>

                                                            <p>
                                                                Quantity:
                                                                {" "}
                                                                {
                                                                    item.quantity
                                                                }
                                                            </p>

                                                            <p>
                                                                Price:
                                                                {" "}
                                                                ₹ {item.price}
                                                            </p>

                                                        </div>
                                                    ))
                                                }

                                            </div>

                                        </div>
                                    ))
                                }

                            </div>
                        )
                }

            </div>

        </div>
    );
}

export default OrdersPage;