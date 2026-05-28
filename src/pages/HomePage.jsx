import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import ProductCard from "../components/ProductCard";

import API from "../api/axios";

function HomePage() {

    const [products, setProducts] =
        useState([]);

    // FETCH PRODUCTS
    const fetchProducts = async () => {

        try {

            const response =
                await API.get("/products");

            setProducts(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    useEffect(() => {

        fetchProducts();

    }, []);

    return (

        <div>

            <Navbar />

            <div className="p-10">

                <h1 className="text-5xl font-bold mb-10">
                    Products
                </h1>

                {
                    products.length === 0 ? (

                        <p>
                            No Products Available
                        </p>

                    ) : (

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                            {
                                products.map(product => (

                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                    />

                                ))
                            }

                        </div>
                    )
                }

            </div>

        </div>
    );
}

export default HomePage;
