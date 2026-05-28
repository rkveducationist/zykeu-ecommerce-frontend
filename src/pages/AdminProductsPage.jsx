import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";

import {
    addProduct,
    updateProduct,
    deleteProduct
} from "../services/adminProductService";

import {
    getAllProducts
} from "../services/productService";

function AdminProductsPage() {

    const [products, setProducts] = useState([]);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({

        name: "",
        description: "",
        price: "",
        quantity: ""
    });

    // LOAD PRODUCTS
    useEffect(() => {

        fetchProducts();

    }, []);

    const fetchProducts = async () => {

        try {

            const data = await getAllProducts();

            setProducts(data);

        } catch (error) {

            console.log(error);

            alert("Failed To Load Products");
        }
    };

    // INPUT CHANGE
    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]: e.target.value
        });
    };

    // ADD PRODUCT
    const handleAddProduct = async (e) => {

        e.preventDefault();

        try {

            await addProduct(formData);

            alert("Product Added Successfully");

            setFormData({

                name: "",
                description: "",
                price: "",
                quantity: ""
            });

            fetchProducts();

        } catch (error) {

            console.log(error);

            alert("Add Product Failed");
        }
    };

    // DELETE PRODUCT
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure to delete this product?"
        );

        if (!confirmDelete) return;

        try {

            await deleteProduct(id);

            alert("Product Deleted");

            fetchProducts();

        } catch (error) {

            console.log(error);

            alert("Delete Failed");
        }
    };

    // EDIT BUTTON
    const handleEditClick = (product) => {

        setEditingId(product.id);

        setFormData({

            name: product.name,

            description: product.description,

            price: product.price,

            quantity: product.quantity
        });
    };

    // UPDATE PRODUCT
    const handleUpdateProduct = async (e) => {

        e.preventDefault();

        try {

            await updateProduct(
                editingId,
                formData
            );

            alert("Product Updated Successfully");

            setEditingId(null);

            setFormData({

                name: "",
                description: "",
                price: "",
                quantity: ""
            });

            fetchProducts();

        } catch (error) {

            console.log(error);

            alert("Update Failed");
        }
    };

    return (

        <div>

            <Navbar />

            <div className="p-10">

                <h1 className="text-4xl font-bold mb-8">
                    ADMIN PRODUCT MANAGEMENT
                </h1>

                {/* FORM */}

                <form
                    onSubmit={
                        editingId
                            ? handleUpdateProduct
                            : handleAddProduct
                    }
                    className="shadow-lg p-6 rounded-lg mb-10"
                >

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            type="text"
                            name="name"
                            placeholder="Product Name"
                            value={formData.name}
                            onChange={handleChange}
                            className="border p-3"
                            required
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Price"
                            value={formData.price}
                            onChange={handleChange}
                            className="border p-3"
                            required
                        />

                        <input
                            type="number"
                            name="quantity"
                            placeholder="Quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            className="border p-3"
                            required
                        />

                        <input
                            type="text"
                            name="description"
                            placeholder="Description"
                            value={formData.description}
                            onChange={handleChange}
                            className="border p-3"
                            required
                        />

                    </div>

                    <button
                        className="bg-black text-white px-6 py-3 rounded mt-6"
                    >
                        {
                            editingId
                                ? "Update Product"
                                : "Add Product"
                        }
                    </button>

                </form>

                {/* PRODUCTS TABLE */}

                <div className="overflow-x-auto">

                    <table className="w-full border">

                        <thead className="bg-black text-white">

                            <tr>

                                <th className="p-3 border">
                                    ID
                                </th>

                                <th className="p-3 border">
                                    Name
                                </th>

                                <th className="p-3 border">
                                    Price
                                </th>

                                <th className="p-3 border">
                                    Quantity
                                </th>

                                <th className="p-3 border">
                                    Actions
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {
                                products.map((product) => (

                                    <tr
                                        key={product.id}
                                        className="text-center"
                                    >

                                        <td className="border p-3">
                                            {product.id}
                                        </td>

                                        <td className="border p-3">
                                            {product.name}
                                        </td>

                                        <td className="border p-3">
                                            ₹ {product.price}
                                        </td>

                                        <td className="border p-3">
                                            {product.quantity}
                                        </td>

                                        <td className="border p-3 space-x-3">

                                            <button
                                                onClick={() =>
                                                    handleEditClick(product)
                                                }
                                                className="bg-blue-500 text-white px-4 py-2 rounded"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() =>
                                                    handleDelete(product.id)
                                                }
                                                className="bg-red-500 text-white px-4 py-2 rounded"
                                            >
                                                Delete
                                            </button>

                                        </td>

                                    </tr>
                                ))
                            }

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default AdminProductsPage;