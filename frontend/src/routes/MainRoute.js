import { lazy } from "react";
import Loadable from "../components/third-party/Loadable";
import MainPage from "../pages/MainPage";
import NavbarContent from "../layout/Header/HeaderContent/NavbarContent";
import ProfilePage from "../pages/profile";
import LoginPage from "../pages/authentication/LoginPage";
import MinimalLayout from "../layout/MinimalLayout";
import DashboardLayout from "../layout/Dashboard";
import ShoppingCard from "../pages/shopping/ShoppingCard";
import HistoryPage from "../pages/shopping/HistoryPage";
import SideBarLayout from "../layout/Sidebar/SideBarLayout";
import CategoryLayout from "../layout/Sidebar/CategoryLayout";
import OrderComplete from "../pages/shopping/OrderComplate";

const MainPageDefault = Loadable(lazy(() => import("../pages/MainPage")));

const MainRoutes = {
  path: "/",
  element: <NavbarContent />,
  children: [
    {
      path: "main",
      element: <MainPageDefault />,
    },
    {
      path: "sidebar",
      element: <CategoryLayout/>,
    },
    {
      path: "profile",
      element: <ProfilePage />,
    },
    {
      path: "shoppingcard",
      element: <ShoppingCard />,
    },
    {
      path: "history",
      element: <HistoryPage />,
    },
    {
      path: "ordercomplete" ,
      element: <OrderComplete />,
    }

  ],
};

export default MainRoutes;
