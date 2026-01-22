import { useContext, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom"
import { AuthContext } from "../../contexts/AuthContext";
import { ToastAlerta } from "../../utils/ToastAlerta";

function Navbar() {

    const navigate = useNavigate();

    const { usuario, handleLogout } = useContext(AuthContext)

    function logout() {

        handleLogout()
        ToastAlerta('O Usuário foi desconectado com sucesso!', 'info')
        navigate('/')
    }

    let component: ReactNode

    if (usuario.token !== "") {

        component = (

            <div className="w-full flex justify-center py-4
                bg-linear-to-r from-slate-950 via-teal-950 to-slate-950
                text-white backdrop-blur-md
                shadow-[0_4px_24px_rgba(20,184,166,0.25)]">

                <div className="container flex justify-between items-center text-lg mx-8">

                    <Link 
                        to="/home" 
                        className="text-2xl font-bold tracking-wide
                        drop-shadow-[0_0_10px_rgba(20,184,166,0.9)]
                        hover:drop-shadow-[0_0_16px_rgba(20,184,166,1)]
                        transition-all">
                        Blog Pessoal
                    </Link>

                    <div className="flex gap-x-10 text-[1.05rem]">

                        <Link 
                            to="/postagens"
                            className="transition-all duration-300
                            drop-shadow-[0_0_6px_rgba(20,184,166,0.6)]
                            hover:drop-shadow-[0_0_14px_rgba(20,184,166,0.95)]
                            hover:text-teal-300">
                            Postagens
                        </Link>

                        <Link 
                            to="/temas"
                            className="transition-all duration-300
                            drop-shadow-[0_0_6px_rgba(20,184,166,0.6)]
                            hover:drop-shadow-[0_0_14px_rgba(20,184,166,0.95)]
                            hover:text-teal-300">
                            Temas
                        </Link>

                        <Link 
                            to="/cadastrartema"
                            className="transition-all duration-300
                            drop-shadow-[0_0_6px_rgba(20,184,166,0.6)]
                            hover:drop-shadow-[0_0_14px_rgba(20,184,166,0.95)]
                            hover:text-teal-300">
                            Cadastrar tema
                        </Link>

                        <Link 
                            to="/perfil"
                            className="transition-all duration-300
                            drop-shadow-[0_0_6px_rgba(20,184,166,0.6)]
                            hover:drop-shadow-[0_0_14px_rgba(20,184,166,0.95)]
                            hover:text-teal-300">
                            Perfil
                        </Link>

                        <Link 
                            to=""
                            onClick={logout}
                            className="transition-all duration-300
                            drop-shadow-[0_0_6px_rgba(239,68,68,0.6)]
                            hover:drop-shadow-[0_0_14px_rgba(239,68,68,0.95)]
                            hover:text-red-400">
                            Sair
                        </Link>

                    </div>
                </div>
            </div>

        )
    }

    return (
        <>
            { component }
        </>
    )
}

export default Navbar
