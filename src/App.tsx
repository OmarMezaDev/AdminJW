import { RouterProvider } from "react-router/dom";
import { router } from "./router/router.provider";
import { UserContextProvider } from "./context/UserContext";

export const App = () => {

    return (
        <div className="bg-gradient h-screen w-screen">
            <UserContextProvider>
                <RouterProvider router={router} />
            </UserContextProvider>
        </div>
    );

}