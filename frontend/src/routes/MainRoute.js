import { lazy } from "react";
import Loadable from "../components/third-party/Loadable";
import MainPage from "../pages/MainPage";
import NavbarContent from "../layout/Header/HeaderContent/NavbarContent";
import ProfilePage from "../pages/profile";
import LoginPage from "../pages/authentication/LoginPage";
import MinimalLayout from "../layout/MinimalLayout";
import DashboardLayout from "../layout/Dashboard";
import ShoppingCart from "../pages/shopping/ShoppingCart";
import HistoryPage from "../pages/shopping/HistoryPage";
import SideBarLayout from "../layout/Sidebar/SideBarLayout";
import CategoryLayout from "../layout/Sidebar/CategoryLayout";
import OrderComplete from "../pages/shopping/OrderComplate";
import ProductDetail from "../pages/shopping/ProductDetail";
import FooterLayout from "../layout/Footer/FooterLayout";
import AppContent from "../layout/AppContent";
import { Outlet } from "react-router-dom";
import OrderError from "../pages/shopping/OrderError";
import Testy from "../pages/shopping/Testy";


import FooterLayout from '../layout/Footer/FooterLayout'
import AppContent from "../layout/AppContent";
import { Outlet } from "react-router-dom";
const MainPageDefault = Loadable(lazy(() => import("../pages/MainPage")));

const MainRoutes = {
  path: "/",
  element:  <NavbarContent />,
  children: [
    {
      path: "main",
      element: <MainPageDefault/>
    },
    {
      path: "sidebar",
      element: <CategoryLayout />,
    },
    {
      path: "profile",
      element: <ProfilePage />,
    },
    {
      path: "shoppingcart",
      element: <ShoppingCart />,
    },
    { path: "/product/:productId", element: <ProductDetail /> },
    {
      path: "history",
      element: <HistoryPage />,
    },
    {
      path: "ordercomplete/:orderId",
      element: <OrderComplete/>,
    },
    {
      path: "ordercomplete" ,
      element: <OrderComplete />,
    },
    {
      path: "ordererror",
      element: <OrderError />,
    },
    {
      path: "testy",
      element: <Testy />,
    }
  ]
};

export default MainRoutes;
