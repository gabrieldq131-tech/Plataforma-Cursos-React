import { useEffect, useState } from "react";
import type { ICategoria } from "../../models/categoria.model";
import { categoriaSchema } from "../../models/categoria.model";
import { categoriasService } from "../../services/categoria.service";
import { CategoriaForm } from "./CategoriaForm";
import { CategoriaTable } from "./CategoriaTable";

export const CategoriasPages = () => {
    const [categoria, setCategoria] = useState<ICategoria | null>(null);
    const [lista, setLista] = useState<ICategoria[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        categoriasService.findAll().then(setLista).catch(console.error);
    }, []);

    const limpar = () => { setCategoria(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: ICategoria): ICategoria | null => {
        setErrors({});
        const result = categoriaSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: ICategoria) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await categoriasService.update(validado.id, validado);
                setLista(prev => prev.map(c => c.id === validado.id ? atualizado : c));
            } else {
                const novo = await categoriasService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await categoriasService.delete(id);
            setLista(prev => prev.filter(c => c.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Categorias</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <CategoriaForm
                        key={categoria ? categoria.id : `new-${keyReiniciar}`}
                        categoria={categoria}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <CategoriaTable
                        categorias={lista}
                        onEdit={c => { setCategoria(c); setErrors({}); }}
                        onDelete={handleDelete}
                        categoriaEmEdicao={categoria}
                    />
                </div>
            </div>
        </div>
    );
};
