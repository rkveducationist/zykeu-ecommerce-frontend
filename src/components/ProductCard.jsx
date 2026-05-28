import { addToCart } from "../services/cartService";

function ProductCard({ product }) {

    const handleAddToCart = async () => {

        try {

            await addToCart(product.id);

            alert("Product Added To Cart");

        } catch (error) {

            console.log(error);

            alert("Add To Cart Failed");
        }
    };

    return (

        <div className="border rounded-xl p-6 shadow-md">

            <h2 className="text-4xl font-bold">
                {product.name}
            </h2>

            <p className="mt-4 text-xl">
                {product.description}
            </p>

            <p className="mt-6 text-green-600 text-5xl font-bold">
                ₹ {product.price}
            </p>

            <p className="mt-4 text-xl">
                Stock: {product.quantity}
            </p>

            <button
                onClick={handleAddToCart}
                className="mt-8 bg-black text-white px-6 py-3 rounded-lg"
            >
                Add To Cart
            </button>

        </div>
    );
}

export default ProductCard;