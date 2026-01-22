import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../../../contexts/AuthContext";
import type Postagem from "../../../models/Postagem";
import type Tema from "../../../models/Tema";
import { atualizar, buscar, cadastrar } from "../../../services/Service";

function FormPostagem() {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false)
    const [temas, setTemas] = useState<Tema[]>([])
    const [tema, setTema] = useState<Tema>({ id: 0, descricao: '' })
    const [postagem, setPostagem] = useState<Postagem>({} as Postagem)

    const { usuario, handleLogout } = useContext(AuthContext)
    const token = usuario.token

    const { id } = useParams<{ id: string }>()

    async function buscarPostagemPorId(id: string) {
        try {
            await buscar(`/postagens/${id}`, setPostagem, {
                headers: { Authorization: token }
            })
        } catch (error: any) {
            if (error.toString().includes('401')) {
                handleLogout()
            }
        }
    }

    async function buscarTemaPorId(id: string) {
        try {
            await buscar(`/temas/${id}`, setTema, {
                headers: { Authorization: token }
            })
        } catch (error: any) {
            if (error.toString().includes('401')) {
                handleLogout()
            }
        }
    }

    async function buscarTemas() {
        try {
            await buscar('/temas', setTemas, {
                headers: { Authorization: token }
            })
        } catch (error: any) {
            if (error.toString().includes('401')) {
                handleLogout()
            }
        }
    }

    useEffect(() => {
        if (token === '') {
            alert('Você precisa estar logado');
            navigate('/');
        }
    }, [token])

    useEffect(() => {
        buscarTemas()
        if (id !== undefined) {
            buscarPostagemPorId(id)
        }
    }, [id])

    useEffect(() => {
        setPostagem({
            ...postagem,
            tema: tema,
        })
    }, [tema])

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setPostagem({
            ...postagem,
            [e.target.name]: e.target.value,
            tema: tema,
            usuario: usuario,
        });
    }

    function retornar() {
        navigate('/postagens');
    }

    async function gerarNovaPostagem(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/postagens`, postagem, setPostagem, {
                    headers: { Authorization: token },
                });
                alert('Postagem atualizada com sucesso')
            } catch (error: any) {
                if (error.toString().includes('401')) {
                    handleLogout()
                } else {
                    alert('Erro ao atualizar a Postagem')
                }
            }
        } else {
            try {
                await cadastrar(`/postagens`, postagem, setPostagem, {
                    headers: { Authorization: token },
                })
                alert('Postagem cadastrada com sucesso');
            } catch (error: any) {
                if (error.toString().includes('401')) {
                    handleLogout()
                } else {
                    alert('Erro ao cadastrar a Postagem');
                }
            }
        }

        setIsLoading(false)
        retornar()
    }

    const carregandoTema = tema.descricao === '';

    return (
        <div className="container flex flex-col mx-auto items-center">

            <h1 className="text-4xl text-center my-8 font-semibold text-teal-400">
                {id !== undefined ? 'Editar Postagem' : 'Cadastrar Postagem'}
            </h1>

            <form
                className="
                    flex flex-col w-1/2 gap-5
                    bg-slate-900 border border-slate-700
                    rounded-xl p-6 shadow-md
                "
                onSubmit={gerarNovaPostagem}
            >

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">
                        Título da Postagem
                    </label>
                    <input
                        type="text"
                        placeholder="Título"
                        name="titulo"
                        required
                        className="
                            bg-slate-950 border border-slate-700
                            rounded-md p-2 text-slate-200
                            focus:outline-none focus:border-teal-500
                        "
                        value={postagem.titulo}
                        onChange={atualizarEstado}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">
                        Texto da Postagem
                    </label>
                    <input
                        type="text"
                        placeholder="Texto"
                        name="texto"
                        required
                        className="
                            bg-slate-950 border border-slate-700
                            rounded-md p-2 text-slate-200
                            focus:outline-none focus:border-teal-500
                        "
                        value={postagem.texto}
                        onChange={atualizarEstado}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-slate-300">
                        Tema da Postagem
                    </label>
                    <select
                        className="
                            bg-slate-950 border border-slate-700
                            rounded-md p-2 text-slate-200
                            focus:outline-none focus:border-teal-500
                        "
                        onChange={(e) => buscarTemaPorId(e.currentTarget.value)}
                    >
                        <option value="" disabled selected>
                            Selecione um Tema
                        </option>

                        {temas.map((tema) => (
                            <option key={tema.id} value={tema.id}>
                                {tema.descricao}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    type="submit"
                    className="
                        w-1/2 mx-auto py-2 rounded-md
                        bg-teal-500 text-slate-900 font-semibold
                        hover:bg-teal-400 transition-colors
                        disabled:bg-slate-700 disabled:text-slate-400
                        flex justify-center
                    "
                    disabled={carregandoTema}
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

export default FormPostagem;
