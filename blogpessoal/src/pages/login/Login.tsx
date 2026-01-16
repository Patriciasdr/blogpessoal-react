import { useContext, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { AuthContext } from "../../contexts/AuthContext";
import type UsuarioLogin from "../../models/UsuarioLogin";
import fotoSite from "../../assets/img/hacker-operando-uma-ilustracao-do-icone-dos-desenhos-animados-laptop-conceito-de-icone-de-tecnologia-isolado-estilo-flat-cartoon_138676-2387 - Editado.png";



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
    <>
      <div className="bg-black grid grid-cols-1 lg:grid-cols-2 h-screen place-items-center font-bold ">
        <form className="flex justify-center items-center flex-col w-1/2 gap-4"
        onSubmit={login}>

          <h2 className="text-white text-5xl">Entrar</h2>
          <div className="text-white flex flex-col w-full">
            <label htmlFor="usuario">Usuario</label>
            <input
              type="text"
              id="usuario"
              name="usuario"
              placeholder="Usuario"
              className="border-2 border-emerald-900 rounded p-2"
              value = {usuarioLogin.usuario}
              onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
            />
          </div>

          <div className="text-white flex flex-col w-full">
            <label htmlFor="senha">Senha</label>
            <input
              type="password"
              id="senha"
              name="senha"
              placeholder="Senha"
              className="border-2 border-emerald-900 rounded p-2"
              value = {usuarioLogin.senha}
              onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
            />
          </div>

          <button
            type="submit"
            className="rounded bg-emerald-900 flex justify-center hover:bg-emerald-950 text-white w-1/2 py-2">
            { isLoading ?
              <ClipLoader
                color="#ffffff"
                size={24}
              /> :
              <span>Entrar</span>
              }
          </button>

          <hr className=" border-slate-800 w-full" />

          <p className="text-white">
            Ainda não tem uma conta?{" "}
            <Link to="/cadastro" className="text-white hover:underline">
              Cadastre-se
            </Link>
          </p>
        </form>

        <div className="lg:block hidden bg-no-repeat w-full min-h-screen bg-cover bg-center"
        style={{ backgroundImage: `url(${fotoSite})` }}
        ></div>
      </div>
    </>
  );
}

export default Login;
