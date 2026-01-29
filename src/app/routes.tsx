import { createBrowserRouter } from "react-router";
import { Layout } from "@/app/components/Layout";
import { Feed } from "@/app/pages/Feed";
import { Movies } from "@/app/pages/Movies";
import { Lists } from "@/app/pages/Lists";
import { Profile } from "@/app/pages/Profile";
import { Trending } from "@/app/pages/Trending";
import { Login } from "@/app/pages/Login";
import { Register } from "@/app/pages/Register";
import { ForgotPassword } from "@/app/pages/ForgotPassword";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/register",
    Component: Register,
  },
  {
    path: "/forgot-password",
    Component: ForgotPassword,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Feed },
      { path: "movies", Component: Movies },
      { path: "lists", Component: Lists },
      { path: "trending", Component: Trending },
      { path: "profile", Component: Profile },
    ],
  },
]);
