import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getCart, removeCartItem } from "../services/cartService";
import { createPayment, verifyPayment } from "../services/paymentService";
import { useNavigate } from "react-router-dom";

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate(); // ✅ INSIDE COMPONENT

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const data = await getCart();
      setCartItems(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (cartId) => {
    try {
      await removeCartItem(cartId);
      fetchCart();
    } catch (error) {
      console.log(error);
    }
  };

  // ✅ CHECKOUT WITH RAZORPAY
  const handleCheckout = async () => {
    try {
      const data = await createPayment();

      const options = {
        key: "rzp_test_SkuHhwk7kQ0glm",
        amount: data.amount * 100,
        currency: "INR",
        name: "Zykeu Store",
        description: "Order Payment",
        order_id: data.razorpayOrderId,

        handler: async function (response) {

          try {

            await verifyPayment(
              response.razorpay_order_id,
              response.razorpay_payment_id
            );

            alert("Payment Successful");

            // CLEAR LOCAL CART UI
            setCartItems([]);

            // SMALL DELAY FOR DB UPDATE
            setTimeout(() => {
              navigate("/orders");
            }, 1000);

          } catch (error) {

            console.log(error);

            alert("Payment Verification Failed");
          }
        },

        prefill: {
          name: localStorage.getItem("username"),
        },

        theme: {
          color: "#000",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

    } catch (error) {
      console.log(error);
      alert("Payment Failed");
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <Navbar />

      <div className="p-10">
        <h1 className="text-4xl font-bold mb-8">Your Cart</h1>

        {cartItems.length === 0 ? (
          <p>Cart Is Empty</p>
        ) : (
          <div className="space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="border p-4 rounded-lg flex justify-between items-center"
              >
                <div>
                  <h2 className="text-xl font-bold">
                    {item.product.name}
                  </h2>
                  <p>₹ {item.product.price}</p>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <button
                  onClick={() => handleRemove(item.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-4">
                Total: ₹ {calculateTotal()}
              </h2>

              <button
                onClick={handleCheckout}
                className="bg-black text-white px-6 py-3 rounded-lg"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartPage;