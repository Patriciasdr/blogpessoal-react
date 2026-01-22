import { useState, useContext, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { AuthContext } from "../../../contexts/AuthContext"
import type Postagem from "../../../models/Postagem"
import { buscar, deletar } from "../../../services/Service"
import { ClipLoader } from "react-spinners"

function DeletarPostagem() {

    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [postagem, setPostagem] = useState<Postagem>({} as Postagem)

    const { id } = useParams<{ id: string }>()

    const { usuario, handleLogout } = useContext(AuthContext)
    const token = usuario.token

    async function buscarPorId(id: string) {
        try {
            await buscar(`/postagens/${id}`, setPostagem, {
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

    async function deletarPostagem() {
        setIsLoading(true)

        try {
            await deletar(`/postagens/${id}`, {
                headers: {
                    'Authorization': token
                }
            })

            alert('Postagem apagada com sucesso')

        } catch (error: any) {
            if (error.toString().includes('401')) {
                handleLogout()
            } else {
                alert('Erro ao deletar a postagem.')
            }
        }

        setIsLoading(false)
        retornar()
    }

    function retornar() {
        navigate("/postagens")
    }

    return (
        <div className="container w-1/3 mx-auto">

            <h1 className="text-4xl text-center my-6 font-semibold text-teal-400">
                Deletar Postagem
            </h1>

            <p className="text-center text-sm mb-6 text-slate-400">
                Você tem certeza de que deseja apagar a postagem a seguir?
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
                <div className="p-6 space-y-2">
                    <p className="text-lg font-semibold text-teal-400">
                        {postagem.titulo}
                    </p>

                    <p className="text-sm text-slate-300">
                        {postagem.texto}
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
                        onClick={deletarPostagem}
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

export default DeletarPostagem
