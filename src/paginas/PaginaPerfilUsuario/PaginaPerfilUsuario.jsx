import Inicial from "../../componentes/Inicial/Inicial";
import InputCustomizado from "../../componentes/InputCustomizado/InputCustomizado";
import BotaoCustomizado from "../../componentes/BotaoCustomizado/BotaoCustomizado";

function PaginaPerfilUsuario() {

    const sair = () =>{}



    return <Inicial titulo="Meu perfil">
        <InputCustomizado label="nome"/>
        <InputCustomizado label="email"/>
        <BotaoCustomizado tipo="primario" aoClicar={sair}>sair</BotaoCustomizado>

    </Inicial>
}

export default PaginaPerfilUsuario;