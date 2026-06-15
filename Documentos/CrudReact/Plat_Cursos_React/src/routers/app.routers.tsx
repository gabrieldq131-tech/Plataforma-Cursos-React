import { Route, Routes } from "react-router-dom";
import { HomePages } from "../pages/HomePages";
import { CategoriasPages } from "../pages/CategoriasPages";
import { TrilhaPages } from "../pages/TrilhaPages";
import { CursosPages } from "../pages/CursosPages";
import { ModulosPages } from "../pages/ModulosPages";
import { AulasPages } from "../pages/AulasPages";
import { UsuarioPages } from "../pages/UsuarioPages";
import { MatriculasPages } from "../pages/MatriculasPages";
import { ProgressoAulasPages } from "../pages/ProgressoAulasPages";
import { AvaliacoesPages } from "../pages/AvaliacoesPages";
import { CertificadosPages } from "../pages/CertificadosPages";
import { PlanosPages } from "../pages/PlanosPages";
import { AssinaturasPages } from "../pages/AssinaturasPages";
import { PagamentosPages } from "../pages/PagamentosPages";

export const AppRouter = () => {
    return (
        <Routes>
            <Route path="/"             element={<HomePages />} />
            <Route path="/categorias"   element={<CategoriasPages />} />
            <Route path="/trilhas"      element={<TrilhaPages />} />
            <Route path="/cursos"       element={<CursosPages />} />
            <Route path="/modulos"      element={<ModulosPages />} />
            <Route path="/aulas"        element={<AulasPages />} />
            <Route path="/usuarios"     element={<UsuarioPages />} />
            <Route path="/matriculas"   element={<MatriculasPages />} />
            <Route path="/progresso"    element={<ProgressoAulasPages />} />
            <Route path="/avaliacoes"   element={<AvaliacoesPages />} />
            <Route path="/certificados" element={<CertificadosPages />} />
            <Route path="/planos"       element={<PlanosPages />} />
            <Route path="/assinaturas"  element={<AssinaturasPages />} />
            <Route path="/pagamentos"   element={<PagamentosPages />} />
        </Routes>
    );
};
