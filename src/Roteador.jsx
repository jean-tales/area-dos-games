import { createBrowserRouter, RouterProvider } from "react-router-dom";
import PaginaInicial from "./paginas/PaginaInicial/PaginaInicial";
import PaginaCadastroJogos from "./paginas/PaginaCadastroJogos/PaginaCadastroJogos";
import PaginaListaJogos from "./paginas/PaginaListaJogos/PaginaListaJogos";
import PaginaCadastroUsuario from "./paginas/PaginaCadastroUsuario/PaginaCadastroUsuario";
import PaginaLogin from "./paginas/PaginaLogin/PaginaLogin";
import ValidarAutenticacao from "./ValidarAutenticacao";
import PaginaPerfilUsuario from "./paginas/PaginaPerfilUsuario/PaginaPerfilUsuario";
import Cabecalho from "./componentes/Cabecalho/Cabecalho";
import { Outlet } from "react-router-dom";
import Rodape from "./componentes/Rodape/Rodape";

const LayoutDefault = () => {
  return (
    <>
      <Cabecalho />
      <Outlet />
      <Rodape />
    </>
  );
};

const roteador = createBrowserRouter([
  {
    path: "",
    element: <LayoutDefault />,
    children: [
      {
        path: "login",
        element: <PaginaLogin />,
      },
      {
        path: "cadastro-usuario",
        element: <PaginaCadastroUsuario />,
      },

      {
        path: "",
        element: <ValidarAutenticacao />,
        children: [
          {
            path: "",
            element: <PaginaInicial />,
          },
          {
            path: "cadastro-jogos/:id?",
            element: <PaginaCadastroJogos />,
          },
          {
            path: "lista-jogos",
            element: <PaginaListaJogos />,
          },
          {
            path: "perfil-usuario",
            element: <PaginaPerfilUsuario/>,
          },
        ],
      },
    ],
  },
]);

function Roteador() {
  return <RouterProvider router={roteador} />;
}

export default Roteador;
