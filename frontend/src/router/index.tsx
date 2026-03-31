import {
  RouterProvider,
  createBrowserRouter,
  Navigate,
  useParams,
} from "react-router";
import { useFrappeGetCall } from "frappe-react-sdk";
import Layout from "../pages/Layout";
import ListView from "../pages/ListView";
import Doctype from "../pages/Doctype";
import Dashboard from "../pages/Dashboard";
import { Spinner } from "@heroui/spinner";
import { useDispatch } from "react-redux";
import { setDoctypeInfo } from "../features/doctypeSlice";
import { useEffect, type JSX } from "react";

export const AppRouter = () => {
  const { data, isLoading } = useFrappeGetCall(
    "mini_erp.api.get_routes_with_children"
  );
  const dispatch = useDispatch();

  useEffect(() => {
    if (data?.message) {
      dispatch(setDoctypeInfo(data.message));
    }
  }, [data?.message, dispatch]);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Spinner className="animate-pulse" label="Getting SideMenu Items..." />
      </div>
    );

  const allowedDoctypes =
    data?.message?.map((r: any) => r.target_doctype) ?? [];

  const children = [
    {
      path: "dashboard",
      element: <Dashboard />,
    },
    {
      path: "doctype/:doctype",
      element: (
        <DoctypeGuard allowed={allowedDoctypes}>
          <ListView />
        </DoctypeGuard>
      ),
    },
    {
      path: "doctype/:doctype/:docname",
      element: (
        <DoctypeGuard allowed={allowedDoctypes}>
          <Doctype />
        </DoctypeGuard>
      ),
    },
    {
      path: "*",
      element: <Dashboard />,
    },
  ];

  const router = createBrowserRouter(
    [
      {
        path: "/",
        element: <Layout />,
        children,
      },
    ],
    {
      basename: import.meta.env.VITE_BASE_PATH,
    }
  );

  return <RouterProvider router={router} />;
};

const DoctypeGuard = ({
  allowed,
  children,
}: {
  allowed: string[];
  children: JSX.Element;
}) => {
  const { doctype } = useParams();
  if (!doctype || !allowed.includes(doctype)) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};
