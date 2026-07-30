import { useContext, useEffect, useState } from "react";
import { TiThMenu } from "react-icons/ti";
import { Outlet, useNavigate } from "react-router";
import { UserContext } from "../../context/UserContext";

export const Layout = () => {

    let navigate = useNavigate();

    const { user } = useContext(UserContext);
    const [menuOpen, setMenuOpen] = useState<boolean>(false);

    useEffect(() => {

        if (!user)
            navigate('/login')

    }, [user])


    return (
        <main className="relative h-screen w-screen overflow-x-hidden">
            <header className="sticky top-0 flex justify-end items-center bg-glass w-full h-16 px-4 py-2">
                <ul className={`absolute flex items-center text-white text-xl px-2 right-20 h-10 w-auto ${menuOpen ? 'right-[calc(85%)] md:right-[calc(75%)] lg:right-[calc(33%)]' : 'right-2 md:right-10'} transition-all transition-normal duration-700`}>
                    <li className="min-w-50 max-w-60">
                        Bienvenido <b>{user ? user.name : ''}</b>
                    </li>
                </ul>
                <button
                    onClick={() => setMenuOpen(prev => !prev)}
                    className={`absolute h-10 w-10 rounded-md ${menuOpen ? 'right-[calc(78%)] md:right-[calc(72%)] lg:right-[calc(31%)]' : 'right-5'} transition-all transition-normal duration-700`}>
                    {/* <img className={`bg-transparent h-full w-full ${menuOpen ? 'rotate-180' : ''} transition-all transition-normal duration-700`} src="/src/assets/icons/menu.png" alt="menu" /> */}
                    <TiThMenu className={`bg-transparent h-full w-full ${menuOpen ? 'rotate-180' : ''} transition-all transition-normal duration-700 text-white`} />
                </button>
            </header>
            <aside className={`fixed top-0 z-10 ${menuOpen ? 'right-0' : '-right-[calc(70%)] lg:-right-[calc(30%)]'} transition-all transition-normal duration-700 bg-glass w-[70%] lg:w-[30%] h-screen `}>
                <header className="sticky flex justify-start items-center h-16 px-4 py-2">
                    {/* <button
                        onClick={() => setMenuOpen(prev => !prev)}
                        className="text-2xl font-bold h-full w-10">X</button> */}
                </header>
            </aside>
            <section className="fixed top-16 w-full h-20 px-10 py-6 text-white">
                {<Outlet />}
            </section>
        </main>
    );

}