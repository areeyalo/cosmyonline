import { lazy } from "react";
import MinimalLayout from "../layout/MinimalLayout";
import LoginPage from "../pages/authentication/LoginPage";
import RegisterPage from "../pages/authentication/RegisterPage";
import Loadable from "../components/third-party/Loadable";
import ForgotPassword from "../pages/authentication/ForgotPassword";

//render - login
const AuthLogin = Loadable(lazy(() => import("../pages/authentication/LoginPage")));
const AuthRegister = Loadable(
  lazy(() => import("../pages/authentication/RegisterPage"))
);

const LoginRoutes = {
  path: "/",
  element: <MinimalLayout />,
  children: [
    {
      path: "/",
      element: <AuthLogin />,
    },
    {
      path: "/login",
      element: <AuthLogin />,
    },
    {
      path: "/register",
      element: <AuthRegister />,
    },
    {
      path: "/forgotpassword",
      element: <ForgotPassword />,
    },
  ],
};

export default LoginRoutes;
