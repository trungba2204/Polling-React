import { Suspense } from "react";
import {
  createBrowserRouter,
  Outlet,
  RouterProvider,
  type RouteObject,
} from "react-router";
import "./App.css";
import MainLayouts from "./layouts/MainLayouts";
import Home from "./pages/Home";
import Login from "./pages/auth/login/Login";
import Signup from "./pages/auth/signup/Signup";
import Dashboard from "./user/dashboard/Dashboard";
import CreatePoll from "./user/create-poll/CreatePoll";
import ViewMyPoll from "./user/view-my-polls/ViewMyPoll";
import ViewPollDetails from "./user/view-poll.details/ViewPollDetails";
function App() {
  const approutes: RouteObject[] = [
    {
      path: "/",
      element: <MainLayouts />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/signup",
          element: <Signup />,
        },
        {
          path: "/login",
          element: <Login />,
        },
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
        {
          path: "/poll",
          element: <CreatePoll />,
        },
        {
          path: "/my-polls",
          element: <ViewMyPoll />,
        },
        {
          path: "/poll/:id/:view",
          element: <ViewPollDetails />,
        },
      ],
    },
  ];

  const router = createBrowserRouter([
    {
      element: <Outlet />,
      children: approutes,
    },
  ]);

  return (
    <Suspense>
      <RouterProvider router={router} />
    </Suspense>
  );
}

export default App;
