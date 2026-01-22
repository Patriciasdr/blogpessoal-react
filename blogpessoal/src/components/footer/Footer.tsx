import { FacebookLogoIcon, GithubLogoIcon, InstagramLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"
import { useContext, type ReactNode } from "react"
import { AuthContext } from "../../contexts/AuthContext"

function Footer() {

    let data = new Date().getFullYear()

    const { usuario } = useContext(AuthContext)

    let component: ReactNode

    if (usuario.token !== "") {

        component = (

            <div
                className="
                    flex justify-center
                    bg-linear-to-r from-slate-950 via-teal-950 to-slate-950
                    text-white
                    border-t border-slate-800
                "
            >
                <div className="container flex flex-col items-center py-6 gap-3">

                    <p className="text-sm font-medium text-slate-300">
                        Blog Pessoal Generation © {data}
                    </p>

                    <p className="text-xs text-slate-400">
                        Acesse nossas redes sociais
                    </p>

                    <div className="flex gap-x-6 mt-2">

                        <a
                            href="https://www.linkedin.com/in/devpatriciasdr/"
                            target="_blank"
                            className="
                                text-slate-400
                                hover:text-teal-400
                                transition-colors
                            "
                        >
                            <LinkedinLogoIcon size={32} weight="bold" />
                        </a>

                        <a
                            href="https://www.instagram.com/witch6itch_/"
                            target="_blank"
                            className="
                                text-slate-400
                                hover:text-teal-400
                                transition-colors
                            "
                        >
                            <InstagramLogoIcon size={32} weight="bold" />
                        </a>

                        <a
                            href="https://github.com/Patriciasdr"
                            target="_blank"
                            className="
                                text-slate-400
                                hover:text-teal-400
                                transition-colors
                            "
                        >
                            <GithubLogoIcon size={32} weight="bold" />
                        </a>

                    </div>
                </div>
            </div>

        )
    }

    return (
        <>
            {component}
        </>
    )
}

export default Footer
