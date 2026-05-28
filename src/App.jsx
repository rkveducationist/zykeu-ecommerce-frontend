import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import HomePage from "./pages/HomePage";

import LoginPage from "./pages/LoginPage";

import RegisterPage from "./pages/RegisterPage";

import AdminDashboard from "./pages/AdminDashboard";

import AdminProductsPage from "./pages/AdminProductsPage";

import CartPage from "./pages/CartPage";

import OrdersPage from "./pages/OrdersPage";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* PUBLIC */}

                <Route
                    path="/"
                    element={<HomePage />}
                />

                <Route
                    path="/login"
                    element={<LoginPage />}
                />

                <Route
                    path="/register"
                    element={<RegisterPage />}
                />

                {/* USER */}

                <Route
                    path="/cart"
                    element={<CartPage />}
                />

                <Route
                    path="/orders"
                    element={<OrdersPage />}
                />

                {/* ADMIN */}

                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/products"
                    element={<AdminProductsPage />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;