import { useState, useContext, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AuthContext } from "../../../contexts/AuthContext"
import type Tema from "../../../models/Tema"
import { buscar, deletar } from "../../../services/Service"
import { ClipLoader } from "react-spinners"

function DeletarTema() {

    const navigate = useNavigate()

    const [tema, setTema] = useState<Tema>({} as Tema)
    const [isLoading, setIsLoading] = useState<boolean>(false)
    
    const { usuario, handleLogout } = useContext(AuthContext)
    const token = usuario.token

    const { id } = useParams<{ id: string }>()

    async function buscarPorId(id: string) {
        try {
            await buscar(`/temas/${id}`, setTema, {
                headers: {
                    'Authorization': token
                }
            })
        } catch (error: any) {
            if (error.toString().includes('401')) {
                handleLogout()
            }
        }
    }

    useEffect(() => {
        if (token === '') {
            alert('Você precisa estar logado')
            navigate('/')
        }
    }, [token])

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    async function deletarTema() {
        setIsLoading(true)

        try {
            await deletar(`/temas/${id}`, {
                headers: {
                    'Authorization': token
                }
            })

            alert('Tema deletado com sucesso')

        } catch (error: any) {
            if (error.toString().includes('401')) {
                handleLogout()
            } else {
                alert('Erro ao deletar o tema.')
            }
        }

        setIsLoading(false)
        retornar()
    }

    function retornar() {
        navigate("/temas")
    }

    return (
        <div className="container w-1/3 mx-auto">

            <h1 className="text-4xl text-center my-6 font-semibold text-teal-400">
                Deletar Tema
            </h1>

            <p className="text-center text-sm mb-6 text-slate-400">
                Você tem certeza de que deseja apagar o tema a seguir?
            </p>

            <div
                className="
                    border border-slate-700
                    bg-slate-900
                    flex flex-col rounded-xl overflow-hidden
                    shadow-md
                "
            >
                {/* CONTEÚDO */}
                <div className="flex flex-col items-center justify-center px-6 py-10 gap-2">
                    <span className="text-xs uppercase tracking-widest text-slate-400">
                        Tema
                    </span>

                    <p className="text-2xl font-semibold text-teal-400 text-center">
                        {tema.descricao}
                    </p>
                </div>

                {/* AÇÕES */}
                <div className="flex border-t border-slate-800">
                    <button
                        className="
                            w-full py-3
                            text-sm font-medium text-slate-300
                            hover:bg-slate-800
                            transition-colors
                        "
                        onClick={retornar}
                    >
                        Não
                    </button>

                    <button
                        className="
                            w-full py-3
                            text-sm font-medium text-red-400
                            hover:bg-slate-800
                            transition-colors
                            flex items-center justify-center
                        "
                        onClick={deletarTema}
                    >
                        {isLoading
                            ? <ClipLoader color="#f87171" size={22} />
                            : <span>Sim</span>
                        }
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DeletarTema
