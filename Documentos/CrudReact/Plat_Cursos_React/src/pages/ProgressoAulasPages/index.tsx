import { useEffect, useState } from "react";
import type { IProgressoAula } from "../../models/progresso_aula.model";
import { progressoAulaSchema } from "../../models/progresso_aula.model";
import { progressoAulasService } from "../../services/progresso_aula.service";
import { usuariosService } from "../../services/usuario.service";
import { aulasService } from "../../services/aula.service";
import type { IUsuario } from "../../models/usuario.model";
import type { IAula } from "../../models/aula.model";
import { ProgressoAulaForm } from "./ProgressoAulaForm";
import { ProgressoAulaTable } from "./ProgressoAulaTable";

export const ProgressoAulasPages = () => {
    const [item, setItem] = useState<IProgressoAula | null>(null);
    const [lista, setLista] = useState<IProgressoAula[]>([]);
    const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
    const [aulas, setAulas] = useState<IAula[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        progressoAulasService.findAll().then(setLista).catch(console.error);
        usuariosService.findAll().then(setUsuarios).catch(console.error);
        aulasService.findAll().then(setAulas).catch(console.error);
    }, []);

    const limpar = () => { setItem(null); setErrors({}); setKeyReiniciar(p => p + 1); };

    const validar = (dados: IProgressoAula): IProgressoAula | null => {
        setErrors({});
        const result = progressoAulaSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(e => { if (e.path[0]) erros[e.path[0] as string] = e.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: IProgressoAula) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const att = await progressoAulasService.update(validado.id, validado);
                setLista(prev => prev.map(p => p.id === validado.id ? att : p));
            } else {
                const novo = await progressoAulasService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (e) { console.error(e); }
    };

    const handleDelete = async (id: string) => {
        try {
            await progressoAulasService.delete(id);
            setLista(prev => prev.filter(p => p.id !== id));
        } catch (e) { console.error(e); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Progresso de Aulas</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <ProgressoAulaForm
                        key={item ? item.id : `new-${keyReiniciar}`}
                        progresso={item}
                        usuarios={usuarios}
                        aulas={aulas}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <ProgressoAulaTable
                        progressos={lista}
                        usuarios={usuarios}
                        aulas={aulas}
                        onEdit={p => { setItem(p); setErrors({}); }}
                        onDelete={handleDelete}
                        emEdicao={item}
                    />
                </div>
            </div>
        </div>
    );
};
