import { createBrowserRouter } from "react-router"
import Register from "../features/auth/pages/Register"
import Login from "../features/auth/pages/Login"
import Createproduct from "../features/product/pages/Createproduct"
import Home from "../features/product/pages/Home"
import Dashboard from "../features/product/pages/Dashboard"
import Protected from "../features/auth/components/Protected"
import ProductDetail from "../features/product/pages/ProductDetail"
import SellerProductDetails from "../features/product/pages/SellerProductDetails"
import Cart from "../features/cart/pages/Cart"
import AppLayout from "./AppLayout"
import OrderSuccess from "../features/cart/pages/OrderSucess"

export const routes = createBrowserRouter([
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/order-success",
        element: <OrderSuccess />
    },
    {   
        element : <AppLayout />,
        children : [
            {
                path: "/",
                element: <Home />
            },
            {
                path : "/:productId",
                element : <ProductDetail />
            },
            {
                path : "/cart",
                element : <Protected>
                    <Cart />
                </Protected>
            },
            {
                path : "/seller",
                children : [
                    {
                    path: "/seller/create",
                    element: <Protected role = "seller">
                        <Createproduct />
                    </Protected>
                    },
                    {
                        path : "/seller/dashboard",
                        element : <Protected role = "seller">
                        <Dashboard />
                    </Protected>
                    },
                    {
                        path : "/seller/product/:productId",
                        element : <Protected role = "seller">
                        <SellerProductDetails />
                    </Protected>
                    }
                ]
            },
        ]
    }
])