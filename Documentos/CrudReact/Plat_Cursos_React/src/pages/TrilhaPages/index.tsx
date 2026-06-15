import { useEffect, useState } from "react";
import type { ITrilha } from "../../models/trilha.model";
import { trilhaSchema } from "../../models/trilha.model";
import { trilhasService } from "../../services/trilha.service";
import { categoriasService } from "../../services/categoria.service";
import type { ICategoria } from "../../models/categoria.model";
import { TrilhaForm } from "./TrilhaForm";
import { TrilhaTable } from "./TrilhaTable";

export const TrilhaPages = () => {
    const [trilha, setTrilha] = useState<ITrilha | null>(null);
    const [lista, setLista] = useState<ITrilha[]>([]);
    const [categorias, setCategorias] = useState<ICategoria[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        trilhasService.findAll().then(setLista).catch(console.error);
        categoriasService.findAll().then(setCategorias).catch(console.error);
    }, []);

    const limpar = () => { setTrilha(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: ITrilha): ITrilha | null => {
        setErrors({});
        const result = trilhaSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: ITrilha) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await trilhasService.update(validado.id, validado);
                setLista(prev => prev.map(t => t.id === validado.id ? atualizado : t));
            } else {
                const novo = await trilhasService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await trilhasService.delete(id);
            setLista(prev => prev.filter(t => t.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Trilhas</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <TrilhaForm
                        key={trilha ? trilha.id : `new-${keyReiniciar}`}
                        trilha={trilha}
                        categorias={categorias}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <TrilhaTable
                        trilhas={lista}
                        categorias={categorias}
                        onEdit={t => { setTrilha(t); setErrors({}); }}
                        onDelete={handleDelete}
                        trilhaEmEdicao={trilha}
                    />
                </div>
            </div>
        </div>
    );
};
