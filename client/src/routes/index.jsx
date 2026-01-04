import AppLayout from "../layouts/AppLayout";
import Home from "../pages/Home";
import Chat from "../pages/Chat";
import AboutUs from "../pages/AboutUs";
import Support from "../pages/Support";
import { createBrowserRouter, Navigate } from "react-router-dom";
import Project from "../pages/Project";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/home" replace />,
      },
      {
        path: "home",
        element: <Home />,
      },
      {
        path: "chat",
        element: <Chat />,
      },
      {
        path: "about-us",
        element: <AboutUs />,
      },
      {
        path: "support",
        element: <Support />,
      },
      {
        path: "project",
        element: <Project />,
      },
    ],
  },
]);

export default router;
