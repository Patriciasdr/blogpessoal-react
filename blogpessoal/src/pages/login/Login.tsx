import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../../contexts/AuthContext";
import type UsuarioLogin from "../../models/UsuarioLogin";
import fotoLogin from "../../assets/img/login@4x.png";

function Login() {

    const navigate = useNavigate();

    const { usuario, handleLogin, isLoading } = useContext(AuthContext)

    const [usuarioLogin, setUsuarioLogin] = useState<UsuarioLogin>(
        {} as UsuarioLogin
    )

    useEffect(() => {
        if (usuario.token !== "") {
            navigate('/home')
        }
    }, [usuario])

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setUsuarioLogin({
            ...usuarioLogin,
            [e.target.name]: e.target.value
        })
    }

    function login(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        handleLogin(usuarioLogin)
    }

    return (
        <div className="
            bg-linear-to-r from-slate-950 via-teal-950 to-slate-950
            grid grid-cols-1 lg:grid-cols-2
            h-screen place-items-center font-bold
        ">

            <form
                className="
                    flex justify-center items-center flex-col
                    w-1/2 gap-4
                "
                onSubmit={login}
            >

                <h2 className="
                    text-5xl text-teal-400
                    drop-shadow-[0_0_10px_rgba(20,184,166,0.9)]
                ">
                    Entrar
                </h2>

                <div className="text-white flex flex-col w-full gap-1">
                    <label htmlFor="usuario" className="text-teal-300">
                        Usuário
                    </label>
                    <input
                        type="text"
                        id="usuario"
                        name="usuario"
                        placeholder="Usuário"
                        className="
                            bg-slate-950 border-2 border-teal-700
                            rounded-lg p-2 text-slate-200
                            focus:outline-none focus:ring-2 focus:ring-teal-500
                            focus:bg-slate-950
                        "
                        value={usuarioLogin.usuario}
                        onChange={atualizarEstado}
                    />
                </div>

                <div className="text-white flex flex-col w-full gap-1">
                    <label htmlFor="senha" className="text-teal-300">
                        Senha
                    </label>
                    <input
                        type="password"
                        id="senha"
                        name="senha"
                        placeholder="Senha"
                        className="
                            bg-slate-950 border-2 border-teal-700
                            rounded-lg p-2 text-slate-200
                            focus:outline-none focus:ring-2 focus:ring-teal-500
                            focus:bg-slate-950
                        "
                        value={usuarioLogin.senha}
                        onChange={atualizarEstado}
                    />
                </div>

                <button
                    type="submit"
                    className="
                        rounded-xl bg-teal-500 text-slate-900
                        hover:bg-teal-400
                        w-1/2 py-2 flex justify-center
                        transition shadow-[0_0_12px_rgba(20,184,166,0.6)]
                    "
                >
                    {isLoading
                        ? <ClipLoader color="#0f172a" size={24} />
                        : <span>Entrar</span>
                    }
                </button>

                <hr className="border-slate-800 w-full my-2" />

                <p className="text-slate-300">
                    Ainda não tem uma conta?{" "}
                    <Link
                        to="/cadastro"
                        className="
                            text-teal-400 font-semibold
                            hover:text-teal-300
                            transition
                        "
                    >
                        Cadastre-se
                    </Link>
                </p>

            </form>

            <div
                className="lg:block hidden bg-no-repeat w-full min-h-screen bg-center"
                style={{ backgroundImage: `url(${fotoLogin})`, backgroundSize: "90%" }}
            />

        </div>
    );
}

export default Login;
