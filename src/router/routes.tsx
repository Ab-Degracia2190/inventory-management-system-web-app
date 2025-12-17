import { Suspense, lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PrimaryLoader } from "@organizasyon/base-utilities-react";
import Layout from "@/components/pages/contents/layouts";
import RouteGuard from "@/components/pages/contents/guards/RouteGuard";

// lazy load pages so Suspense can show PrimaryLoader while loading
const Login = lazy(() => import("@/components/pages/contents/auth/login"));
const ForgotPassword = lazy(() => import("@/components/pages/contents/auth/forgot-password"));
const ResetPassword = lazy(() => import("@/components/pages/contents/auth/reset-password"));
const Profile = lazy(() => import("@/components/pages/contents/auth/profile"));
const NotFound = lazy(() => import("@/components/pages/errors/404"));
const Dashboard = lazy(() => import("@/components/pages/contents/dashboard"));

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <Suspense fallback={<PrimaryLoader overlay />}>
        <Login />
      </Suspense>
    ),
    loader: () => {
      const token = localStorage.getItem('authToken');
      if (token) {
        // Redirect to dashboard if already logged in
        window.location.href = '/dashboard';
        return null;
      }
      return null;
    },
  },
  {
    path: "/dashboard",
    element: (
      <RouteGuard>
        <Layout />
      </RouteGuard>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PrimaryLoader overlay />}>
            <Dashboard />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/profile",
    element: (
      <RouteGuard>
        <Layout />
      </RouteGuard>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<PrimaryLoader overlay />}>
            <Profile />
          </Suspense>
        ),
      },
    ],
  },
  {
    path: "/panel",
    loader: () => {
      // Redirect /panel to /dashboard
      window.location.href = '/dashboard';
      return null;
    },
  },
  {
    path: "/forgot-password",
    element: (
      <Suspense fallback={<PrimaryLoader overlay />}>
        <ForgotPassword />
      </Suspense>
    ),
  },
  {
    path: "/reset-password",
    element: (
      <Suspense fallback={<PrimaryLoader overlay />}>
        <ResetPassword />
      </Suspense>
    ),
  },
  {
    path: "*",
    element: (
      <Suspense fallback={<PrimaryLoader overlay />}>
        <NotFound />
      </Suspense>
    ),
  },
]);

const AppRoutes = () => {
  return <RouterProvider router={router} />;
};

export default AppRoutes;
export { router };