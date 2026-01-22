import { Link } from 'react-router-dom'
import type Postagem from '../../../models/Postagem'

interface CardPostagensProps {
    postagem: Postagem
}

function CardPostagem({ postagem }: CardPostagensProps) {
    return (
        <div className="
            border border-slate-700
            bg-slate-900
            flex flex-col rounded-xl overflow-hidden justify-between
            shadow-md
            transition-transform
            hover:scale-[1.01]
        ">
            <div>
                <div className="flex w-full bg-slate-950 py-3 px-4 items-center gap-3">
                    
                    {/* FOTO COM GLOW SUAVE */}
                    <img
                        src={postagem.usuario?.foto}
                        className="
                            h-11 w-11 rounded-full
                            border border-teal-500
                            shadow-[0_0_6px_rgba(20,184,166,0.6)]
                        "
                        alt={postagem.usuario?.nome}
                    />

                    {/* NOME COM NEON DISCRETO */}
                    <h3 className="
                        text-base font-semibold text-teal-300
                        drop-shadow-[0_0_4px_rgba(20,184,166,0.6)]
                    ">
                        {postagem.usuario?.nome}
                    </h3>
                </div>

                <div className="p-4 text-slate-300 space-y-2">
                    <h4 className="text-lg font-semibold text-teal-400">
                        {postagem.titulo}
                    </h4>

                    <p className="text-sm leading-relaxed">
                        {postagem.texto}
                    </p>

                    <p className="text-xs text-slate-400">
                        Tema: {postagem.tema?.descricao}
                    </p>

                    <p className="text-xs text-slate-500">
                        {new Intl.DateTimeFormat("pt-BR", {
                            dateStyle: 'short',
                            timeStyle: 'short',
                        }).format(new Date(postagem.data))}
                    </p>
                </div>
            </div>

            <div className="flex border-t border-slate-800">
                <Link
                    to={`/editarpostagem/${postagem.id}`}
                    className="
                        w-full py-2 text-center
                        text-sm font-medium text-teal-400
                        hover:bg-slate-800
                        transition-colors
                    "
                >
                    Editar
                </Link>

                <Link
                    to={`/deletarpostagem/${postagem.id}`}
                    className="
                        w-full py-2 text-center
                        text-sm font-medium text-red-400
                        hover:bg-slate-800
                        transition-colors
                    "
                >
                    Deletar
                </Link>
            </div>
        </div>
    )
}

export default CardPostagem
