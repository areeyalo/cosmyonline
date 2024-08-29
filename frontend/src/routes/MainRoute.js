import { lazy } from "react";
import Loadable from "../components/third-party/Loadable";
import NavbarContent from "../layout/Header/HeaderContent/NavbarContent";
import ProfilePage from "../pages/profile";
import ShoppingCart from "../pages/shopping/ShoppingCart";
import HistoryPage from "../pages/shopping/HistoryPage";
import SideBarLayout from "../layout/Sidebar/SideBarLayout";
import CategoryLayout from "../layout/Sidebar/CategoryLayout";
import ProductDetail from "../pages/shopping/ProductDetail";
import HistoryDetail from "../pages/shopping/HistoryDetail";
import AppContent from "../layout/AppContent";
import { Outlet } from "react-router-dom";
import Testy from "../pages/shopping/Testy";
import ConfirmOrder from "../pages/shopping/ConfirmOrder";
import NotFound from "../pages/error/NotFound";
import { useRouteError } from "react-router-dom";
//import OrderComplete from "../components/StatusOrder/OrderComplete";
const MainPageDefault = Loadable(lazy(() => import("../pages/MainPage")));

function ErrorPage() {
  const error = useRouteError();
  return (
    <h1 className="title">
      Error Page : ({error.status} / {error.statusText})
    </h1>
  );
}

const MainRoutes = {
  path: "/",
  errorElement: <NotFound />,
  element: <NavbarContent />,
  children: [
    {
      path: "main",
      element: <MainPageDefault />,
      errorElement: <ErrorPage />,
    },
    {
      path: "profile",
      element: <ProfilePage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "shoppingcart",
      element: <ShoppingCart />,
      errorElement: <ErrorPage />,
    },
    {
      path: "/product/:productId",
      element: <ProductDetail />,
      errorElement: <ErrorPage />,
    },
    {
      path: "history",
      element: <HistoryPage />,
      errorElement: <ErrorPage />,
    },
    {
      path: "history/:orderId",
      element: <HistoryDetail/>,
    },
    {
      path: "shoppingcart/confirm/status/:status" ,
      element: <ConfirmOrder />,
    },
    {
      path: "testy",
      element: <Testy />,
      errorElement: <ErrorPage />,
    },
    // {
    //   path: "ordercomplete",
    //   element: <OrderComplete />,
    // },
  ],
};

export default MainRoutes;
