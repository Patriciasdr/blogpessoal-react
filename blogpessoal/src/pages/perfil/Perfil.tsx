import { useContext, useEffect } from "react"
import { useNavigate } from "react-router-dom"

import { AuthContext } from "../../contexts/AuthContext"
import { ToastAlerta } from "../../utils/ToastAlerta"

function Perfil() {
	const navigate = useNavigate()

	const { usuario } = useContext(AuthContext)

	useEffect(() => {
		if (usuario.token === "") {
			ToastAlerta("Você precisa estar logado", 'info')
			navigate("/")
		}
	}, [usuario.token])

	return (
		<div className="flex justify-center mx-4">
			<div className="
				container mx-auto my-6 rounded-2xl overflow-hidden
				bg-slate-900 border border-slate-700
				shadow-md
			">

				{/* CAPA */}
				<img
					className="
						w-full h-72 object-cover
						border-b border-slate-800
					"
					src="https://i.imgur.com/i8ilQEu.png"
					alt="Capa do Perfil"
				/>

				{/* FOTO DE PERFIL */}
				<img
					className="
						rounded-full w-52 mx-auto mt-[-7rem]
						border-4 border-teal-500
						relative z-10
						bg-slate-900
						shadow-[0_0_10px_rgba(20,184,166,0.6)]
					"
					src={usuario.foto}
					alt={`Foto de perfil de ${usuario.nome}`}
				/>

				{/* INFO */}
				<div
					className="
						relative mt-[-4rem] h-64
						flex flex-col items-center justify-center gap-2
						bg-slate-900 text-slate-300
					"
				>
					<p className="text-2xl font-semibold text-teal-400">
						{usuario.nome}
					</p>

					<p className="text-base text-slate-400">
						{usuario.usuario}
					</p>
				</div>

			</div>
		</div>
	)
}

export default Perfil
