import { useEffect, useState } from "react";
import type { IAvaliacao } from "../../models/avaliacao.model";
import { avaliacaoSchema } from "../../models/avaliacao.model";
import { avaliacoesService } from "../../services/avaliacao.service";
import { usuariosService } from "../../services/usuario.service";
import { cursosService } from "../../services/curso.service";
import type { IUsuario } from "../../models/usuario.model";
import type { ICurso } from "../../models/curso.model";
import { AvaliacaoForm } from "./AvaliacaoForm";
import { AvaliacaoTable } from "./AvaliacaoTable";

export const AvaliacoesPages = () => {
    const [item, setItem] = useState<IAvaliacao | null>(null);
    const [lista, setLista] = useState<IAvaliacao[]>([]);
    const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
    const [cursos, setCursos] = useState<ICurso[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        avaliacoesService.findAll().then(setLista).catch(console.error);
        usuariosService.findAll().then(setUsuarios).catch(console.error);
        cursosService.findAll().then(setCursos).catch(console.error);
    }, []);

    const limpar = () => { setItem(null); setErrors({}); setKeyReiniciar(p => p + 1); };

    const validar = (dados: IAvaliacao): IAvaliacao | null => {
        setErrors({});
        const result = avaliacaoSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(e => { if (e.path[0]) erros[e.path[0] as string] = e.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: IAvaliacao) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const att = await avaliacoesService.update(validado.id, validado);
                setLista(prev => prev.map(a => a.id === validado.id ? att : a));
            } else {
                const novo = await avaliacoesService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (e) { console.error(e); }
    };

    const handleDelete = async (id: string) => {
        try {
            await avaliacoesService.delete(id);
            setLista(prev => prev.filter(a => a.id !== id));
        } catch (e) { console.error(e); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Avaliações</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <AvaliacaoForm
                        key={item ? item.id : `new-${keyReiniciar}`}
                        avaliacao={item}
                        usuarios={usuarios}
                        cursos={cursos}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <AvaliacaoTable
                        avaliacoes={lista}
                        usuarios={usuarios}
                        cursos={cursos}
                        onEdit={a => { setItem(a); setErrors({}); }}
                        onDelete={handleDelete}
                        emEdicao={item}
                    />
                </div>
            </div>
        </div>
    );
};
