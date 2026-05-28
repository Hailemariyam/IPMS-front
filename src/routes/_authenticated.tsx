import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { useAuth } from "@/store/auth";

export const Route = createFileRoute("/_authenticated")({
  beforeLoad: ({ location }) => {
    // Mock auth: read directly from the persisted Zustand store.
    if (typeof window !== "undefined" && !useAuth.getState().isAuthenticated) {
      throw redirect({ to: "/login", search: { redirect: location.href } });
    }
  },
  component: () => <Outlet />,
});
