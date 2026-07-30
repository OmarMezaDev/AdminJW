import { createBrowserRouter, createContext, redirect } from "react-router";
import { Login } from "../pages/login/Login";
import { Home } from "../pages/home/Home";
import { Layout } from "../pages/Layout/Layout";
import { UserContext, UserContextProvider } from "../context/UserContext";
import { use } from "react";

export const router = createBrowserRouter([
    {
        Component: Layout,
        // middleware: [logginMiddleware],
        children: [
            { index: true, Component: Home },
        ]
    },
    {
        path: "/login",
        // middleware: [logginMiddleware],
        Component: Login,
    },
    {
        path: '*',
        Component: Login,
        // middleware: [logginMiddleware]
    }
]);

async function logginMiddleware({ request }, next) {

    const usuario = use(UserContext)

    let url = new URL(request.url);

    console.log({ url });

    if (url.pathname === '/login' && usuario.isAuthenticated)
        throw redirect('/home');

    if (url.pathname !== 'login' && !usuario.isAuthenticated)
        throw redirect('/login');

    return next();

}
