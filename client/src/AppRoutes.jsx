import { createBrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout/Layout";
import Home from "./pages/Home/Home";

const AppRoutes = () => {
  return createBrowserRouter([
    {
      path: "/",
      element: <Layout />,

      children: [
        {
          index: true,
          element: <Home />,
        },
      ],
    },
  ]);
};

export default AppRoutes;
