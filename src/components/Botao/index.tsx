import './botao.estilos.css'

interface BotaoProps{
    children:React.ReactNode;
}

const Botao = ({ children } : BotaoProps) => {
  return (
    <button className="botao">
      {children}
    </button>
  )
}