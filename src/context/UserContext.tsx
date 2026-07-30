import { createContext, useState } from "react"
import { type User, users } from "../data/user-mock.data";

interface UserContextProps {

    isAuthenticated: boolean;
    user: User | null;

    login: (email: string, password: string) => boolean;
    logout: () => void;
}

export const UserContext = createContext({} as UserContextProps);

export const UserContextProvider = ({ children }: any) => {

    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = (email: string, password: string): boolean => {

        const usuario = users.find((user) => {

            if (user.email === email && user.password === password)
                return user;

        });

        if (!usuario)
            return false;

        setUser(usuario);
        setIsAuthenticated(true);

        console.log('Usuario Logueado con existo')

        return true;
    }

    const handleLogout = () => {
        setUser(null);
        setIsAuthenticated(false);
        console.log('Cerre Sesion Logout');
    }

    return <UserContext value={{
        isAuthenticated: isAuthenticated,
        user: user,
        login: (email, password) => handleLogin(email, password),
        logout: handleLogout
    }}>{children}</UserContext>

}