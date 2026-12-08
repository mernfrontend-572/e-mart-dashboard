import DashboardLayout from "@/layout/DashboardLayout";
import MainLayout from "@/layout/MainLayout";
import AboutPage from "@/page/AboutPage";
import HomePage from "@/page/HomePage";
import CategoryPage from "@/page/dashboard/CategoryPage";
import OrderPage from "@/page/dashboard/OrderPage";
import OverviewPage from "@/page/dashboard/OverviewPage";
import ProductPage from "@/page/dashboard/ProductPage";
import ProfilePage from "@/page/dashboard/ProfilePage";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "about",
                element: <AboutPage />
            },
        ]
    },
    {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
            {
                index: true,
                element: <OverviewPage />
            },
            {
                path: "category",
                element: <CategoryPage />
            },
            {
                path: "product",
                element: <ProductPage />
            },
            {
                path: "order",
                element: <OrderPage />
            },
            {
                path: "profile",
                element: <ProfilePage />
            },
        ]
    }

]);

export default router