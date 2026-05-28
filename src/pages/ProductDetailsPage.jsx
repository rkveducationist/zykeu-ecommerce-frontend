import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import { getProductById } from "../services/productService";

import { addToCart } from "../services/cartService";

function ProductDetailsPage() {

    const { id } = useParams();

    const [product, setProduct] =
        useState(null);

    const [loading, setLoading] =
        useState(true);

    useEffect(() => {

        fetchProduct();

    }, []);

    const fetchProduct = async () => {

        try {

            const data =
                await getProductById(id);

            setProduct(data);

        } catch (error) {

            console.log(error);

            alert("Failed to load product");

        } finally {

            setLoading(false);
        }
    };

    // ADD TO CART
    const handleAddToCart = async () => {

        try {

            const userId =
                localStorage.getItem("userId");

            if (!userId) {

                alert(
                    "Please login first"
                );

                return;
            }

            await addToCart(
                userId,
                product.id,
                1
            );

            alert(
                "Product Added To Cart"
            );

        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message
                ||
                "Add To Cart Failed"
            );
        }
    };

    if (loading) {

        return <p>Loading...</p>;
    }

    if (!product) {

        return <p>Product Not Found</p>;
    }

    return (

        <div>

            <Navbar />

            <div className="p-10">

                <div className="max-w-3xl mx-auto shadow-lg p-8 rounded-lg">

                    <h1 className="text-4xl font-bold mb-4">
                        {product.name}
                    </h1>

                    <p className="text-gray-600 mb-4">
                        {product.description}
                    </p>

                    <p className="text-2xl text-green-600 font-bold mb-4">
                        ₹ {product.price}
                    </p>

                    <p className="mb-6">
                        Available Stock:
                        {" "}
                        {product.quantity}
                    </p>

                    <button
                        onClick={handleAddToCart}
                        className="bg-black text-white px-6 py-3 rounded-lg"
                    >
                        Add To Cart
                    </button>

                </div>

            </div>

        </div>
    );
}

export default ProductDetailsPage;