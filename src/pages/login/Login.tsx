import { useContext, useRef, useState } from "react";
import { validateEmail } from "../../helpers/Validators";
import { UserContext } from "../../context/UserContext";
import { useNavigate } from "react-router";


export const Login = () => {

    const { login, user } = useContext(UserContext);
    let navegacion = useNavigate();

    const emailInput = useRef(null);
    const [emailError, setEmailError] = useState<string>('');
    const [passwordError, setPasswordError] = useState<string>('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleClick = (event: React.SubmitEvent<HTMLFormElement>) => {

        event.preventDefault();

        setEmailError('');
        setPasswordError('');

        const formData = new FormData(event.currentTarget);

        const email = formData.get('txtEmail')?.toString() ?? '';
        const password = formData.get('txtPassword')?.toString() ?? '';

        console.log(email);

        if (!validateEmail(email)) {
            setEmailError('Email no es valido')

            if (emailInput.current) (emailInput.current as HTMLInputElement).focus();

            return;
        }

        if (!password) {
            console.log(password.length);
            setPasswordError('La Contraseña se encuentra vacia');
            return;
        }

        if (login(email, password)) {
            console.log(user);
            navegacion('/', {});
        }

    }

    return (
        <main className="flex flex-col justify-center items-center h-full w-full">

            <form
                onSubmit={(e) => handleClick(e)}
                className="bg-glass flex flex-col gap-4 justify-center w-[90%] h-50% min-w-[90%] md:w-[60%] md:min-w-[60%] md:h-[50%] lg:w-[30%] lg:min-w-[30%] lg:h-[60%] border rounded-md px-4 py-6">

                <h1 className="text-left text-white font-bold text-2xl lg:text-4xl mb-6">Login</h1>

                <h3 className="text-left text-white font-bold lg:text-2xl">Email</h3>
                <div className="flex flex-wrap gap-1 w-full">
                    <input value={email} onChange={(e) => setEmail(e.currentTarget.value)} ref={emailInput} type="email" className="bg-white w-full rounded-md p-2 lg:text-xl focus:outline-none focus:ring-3 focus:ring-blue-500" autoComplete="false" name="txtEmail" id="txtEmail" placeholder="example@domain.com" />
                    {
                        emailError &&
                        <label htmlFor="txtEmail" className="text-red-900 font-bold">{emailError}</label>
                    }
                </div>


                <h3 className="text-left text-white font-bold lg:text-2xl">Password</h3>
                <div className="flex flex-wrap gap-1 w-full">
                    <input value={password} onChange={(e) => setPassword(e.currentTarget.value)} type="password" className="bg-white w-full rounded-md p-2 lg:text-xl focus:outline-none focus:ring-3 focus:ring-blue-500" autoComplete="false" name="txtPassword" id="txtPassword" placeholder="**********" />
                    {
                        passwordError &&
                        <label htmlFor="txtPassword" className="text-red-900 font-bold">{passwordError}</label>
                    }
                </div>

                <button
                    type="submit"
                    className="bg-blue-950 hover:bg-blue-900 text-white font-light text-md lg:text-2xl p-2 lg:mt-6 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-800 cursor-pointer">
                    Ingresar
                </button>

            </form>

        </main>
    );

}