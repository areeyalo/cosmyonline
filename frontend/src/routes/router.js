import React from "react";
import { createBrowserRouter, useRouteError } from "react-router-dom";
import MainRoutes from "./MainRoute";
import LoginRoutes from "./LoginRoutes";
import OtherRoutes from "./OtherRoutes";

const router = createBrowserRouter([LoginRoutes, MainRoutes, OtherRoutes]);
// process.env.REACT_APP_BASE_NAME
export default router;
