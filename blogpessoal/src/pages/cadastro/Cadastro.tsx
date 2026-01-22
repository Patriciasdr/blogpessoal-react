import fotoLogin from "../../assets/img/login@4x.png";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import type Usuario from "../../models/Usuario";
import { cadastrarUsuario } from "../../services/Service";

function Cadastro() {

  const navigate = useNavigate()
  
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [confirmarSenha, setConfirmarSenha] = useState<string>("")

  const [usuario, setUsuario] = useState<Usuario>({
    id: 0,
    nome: '',
    usuario: '',
    senha: '',
    foto: ''
  })
  
  useEffect(() => {
    if (usuario.id !== 0){
      retornar()
    }
  }, [usuario])

  function retornar(){
    navigate('/')
  }

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>){
    setUsuario({
      ...usuario,
      [e.target.name]: e.target.value
    })
  }

  function handleConfirmarSenha(e: ChangeEvent<HTMLInputElement>){
    setConfirmarSenha(e.target.value)
  }

  async function cadastrarNovoUsuario(e: FormEvent<HTMLFormElement>){
    e.preventDefault()

    if(confirmarSenha === usuario.senha && usuario.senha.length >= 8){
      setIsLoading(true)

      try{
        await cadastrarUsuario(`/usuarios/cadastrar`, usuario, setUsuario)
        alert('Usuário cadastrado com sucesso!')
      }catch(error){
        alert('Erro ao cadastrar o usuário!')
      }
    }else{
      alert('Dados do usuário inconsistentes! Verifique as informações do cadastro.')
      setUsuario({...usuario, senha: ''})
      setConfirmarSenha('')
    }

    setIsLoading(false)
  }

  return (
    <div className="
      bg-linear-to-r from-slate-950 via-teal-950 to-slate-950
      grid grid-cols-1 lg:grid-cols-2
      h-screen place-items-center font-bold
    ">

      <div
        style={{ backgroundImage: `url(${fotoLogin})`, backgroundSize: "90%" }}
        className="
          lg:block hidden
          bg-no-repeat bg-center bg-cover
          w-full min-h-screen
        "
      />

      <form
        className="
          flex justify-center items-center flex-col
          w-2/3 gap-4
        "
        onSubmit={cadastrarNovoUsuario}
      >

        <h2 className="
          text-5xl text-teal-400
          drop-shadow-[0_0_10px_rgba(20,184,166,0.9)]
        ">
          Cadastrar
        </h2>

        <div className="text-white flex flex-col w-full gap-1">
          <label htmlFor="nome" className="text-teal-300">
            Nome
          </label>
          <input
            type="text"
            id="nome"
            name="nome"
            placeholder="Nome"
            className="
              bg-slate-950 border-2 border-teal-700
              rounded-lg p-2 text-slate-200
              focus:outline-none focus:ring-2 focus:ring-teal-500
              focus:bg-slate-950
            "
            value={usuario.nome}
            onChange={atualizarEstado}
          />
        </div>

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
            value={usuario.usuario}
            onChange={atualizarEstado}
          />
        </div>

        <div className="text-white flex flex-col w-full gap-1">
          <label htmlFor="foto" className="text-teal-300">
            Foto
          </label>
          <input
            type="text"
            id="foto"
            name="foto"
            placeholder="Foto"
            className="
              bg-slate-950 border-2 border-teal-700
              rounded-lg p-2 text-slate-200
              focus:outline-none focus:ring-2 focus:ring-teal-500
              focus:bg-slate-950
            "
            value={usuario.foto}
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
            value={usuario.senha}
            onChange={atualizarEstado}
          />
        </div>

        <div className="text-white flex flex-col w-full gap-1">
          <label htmlFor="confirmarSenha" className="text-teal-300">
            Confirmar Senha
          </label>
          <input
            type="password"
            id="confirmarSenha"
            placeholder="Confirmar Senha"
            className="
              bg-slate-950 border-2 border-teal-700
              rounded-lg p-2 text-slate-200
              focus:outline-none focus:ring-2 focus:ring-teal-500
              focus:bg-slate-950
            "
            value={confirmarSenha}
            onChange={handleConfirmarSenha}
          />
        </div>

        <div className="flex justify-around w-full gap-8 mt-2">
          <button
            type="reset"
            className="
              rounded-xl text-slate-200 bg-slate-800
              hover:bg-slate-700
              w-1/2 py-2 transition
            "
            onClick={retornar}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="
              rounded-xl text-slate-900 bg-teal-500
              hover:bg-teal-400
              w-1/2 py-2 flex justify-center
              transition shadow-[0_0_12px_rgba(20,184,166,0.6)]
            "
          >
            {isLoading
              ? <ClipLoader color="#0f172a" size={24} />
              : <span>Cadastrar</span>
            }
          </button>
        </div>

      </form>
    </div>
  )
}

export default Cadastro
