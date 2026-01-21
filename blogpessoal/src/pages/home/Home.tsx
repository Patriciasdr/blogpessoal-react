import fotoSite from "../../assets/img/hacker-operando-uma-ilustracao-do-icone-dos-desenhos-animados-laptop-conceito-de-icone-de-tecnologia-isolado-estilo-flat-cartoon_138676-2387 - Editado.png";
import ListaPostagens from "../../components/postagem/listapostagens/ListaPostagens"
import ModalPostagem from "../../components/postagem/modalpostagem/ModalPostagem"

function Home() {
  return (
    <>
      <div className="bg-linear-to-b from-[#000000] via-[#022c22] to-[#000000]
 flex justify-center">
        <div className='container grid grid-cols-2 text-white'>
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <h2 className='text-5xl font-bold'>
              Seja Bem Vindo(a)!
            </h2>

            <p className='text-xl'>
              Expresse aqui seus pensamentos e opiniões
            </p>

            <div className="flex justify-around gap-4">
              
               <ModalPostagem />

            </div>
          </div>

          <div className="flex justify-center mt-6">
            <img
              src={fotoSite}
              alt="Imagem Página Home"
              className='w-66 h-66  rounded-full object-cover shadow-[0_0_18px_rgba(0,255,127,0.4)]'
            />
          </div>
        </div>
      </div>

        <ListaPostagens/>
    </>
  )
}

export default Home
