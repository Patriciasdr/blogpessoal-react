import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../../../contexts/AuthContext";
import type Tema from "../../../models/Tema";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormTema() {

    const navigate = useNavigate();

    const [tema, setTema] = useState<Tema>({} as Tema)
    const [isLoading, setIsLoading] = useState<boolean>(false)

    const { usuario, handleLogout } = useContext(AuthContext)
    const token = usuario.token

    const { id } = useParams<{ id: string }>();

    async function buscarPorId(id: string) {
        try {
            await buscar(`/temas/${id}`, setTema, {
                headers: { Authorization: token }
            })
        } catch (error: any) {
            if (error.toString().includes('403')) {
                handleLogout()
            }
        }
    }

    useEffect(() => {
        if (token === '') {
            alert('Você precisa estar logado!')
            navigate('/')
        }
    }, [token])

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id)
        }
    }, [id])

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setTema({
            ...tema,
            [e.target.name]: e.target.value
        })
    }

    function retornar() {
        navigate("/temas")
    }

    async function gerarNovoTema(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/temas`, tema, setTema, {
                    headers: { 'Authorization': token }
                })
                alert('O Tema foi atualizado com sucesso!')
            } catch (error: any) {
                if (error.toString().includes('401')) {
                    handleLogout();
                } else {
                    alert('Erro ao atualizar o tema.')
                }
            }
        } else {
            try {
                await cadastrar(`/temas`, tema, setTema, {
                    headers: { 'Authorization': token }
                })
                alert('O Tema foi cadastrado com sucesso!')
            } catch (error: any) {
                if (error.toString().includes('401')) {
                    handleLogout();
                } else {
                    alert('Erro ao cadastrar o tema.')
                }
            }
        }

        setIsLoading(false)
        retornar()
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto">

            <h1 className="text-4xl text-center my-8 font-semibold text-teal-400">
                {id === undefined ? 'Cadastrar Tema' : 'Editar Tema'}
            </h1>

            <form
                className="
                    w-1/2 flex flex-col gap-5
                    bg-slate-900 border border-slate-700
                    rounded-xl p-6 shadow-md
                "
                onSubmit={gerarNovoTema}
            >
                <div className="flex flex-col gap-2">
                    <label
                        htmlFor="descricao"
                        className="text-sm font-medium text-slate-300"
                    >
                        Descrição do Tema
                    </label>

                    <input
                        type="text"
                        placeholder="Descreva aqui seu tema"
                        name="descricao"
                        className="
                            bg-slate-950 border border-slate-700
                            rounded-md p-2 text-slate-200
                            focus:outline-none focus:border-teal-500
                        "
                        value={tema.descricao}
                        onChange={(e) => atualizarEstado(e)}
                    />
                </div>

                <button
                    className="
                        w-1/2 mx-auto py-2 rounded-md
                        bg-teal-500 text-slate-900 font-semibold
                        hover:bg-teal-400 transition-colors
                        disabled:bg-slate-700 disabled:text-slate-400
                        flex justify-center
                    "
                    type="submit"
                >
                    {isLoading
                        ? <ClipLoader color="#0f172a" size={22} />
                        : <span>{id === undefined ? 'Cadastrar' : 'Atualizar'}</span>
                    }
                </button>
            </form>
        </div>
    );
}

export default FormTema;
