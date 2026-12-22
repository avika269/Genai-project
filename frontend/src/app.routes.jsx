import { createBrowserRouter } from "react-router-dom";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },{
    path:"/",
    element:<Protected><Home/></Protected>
  },
  {
    path:"/interview/:interviewId",
    element:<Protected>Home</Protected>
  }
]);

export default router;