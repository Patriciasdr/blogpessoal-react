import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';
import FormPostagem from '../formpostagem/FormPostagem';

function ModalPostagem() {
    return (
        <>
            <Popup
                trigger={
                    <button
                        className="
                            border border-teal-500
                            rounded-xl px-6 py-2
                            bg-slate-900 text-teal-300 font-semibold
                            shadow-[0_0_12px_rgba(20,184,166,0.6)]
                            drop-shadow-[0_0_6px_rgba(20,184,166,0.7)]
                            transition-all duration-300
                            hover:bg-teal-500 hover:text-slate-900
                            hover:shadow-[0_0_20px_rgba(20,184,166,0.95)]
                        "
                    >
                        Nova Postagem
                    </button>
                }
                modal
                contentStyle={{
                    background: '#020617', // slate-950
                    borderRadius: '1rem',
                    paddingBottom: '2rem',
                    boxShadow: '0 0 32px rgba(20,184,166,0.45)',
                    border: '1px solid rgba(20,184,166,0.5)'
                }}
            >
                <FormPostagem />
            </Popup>
        </>
    );
}

export default ModalPostagem;
