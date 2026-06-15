import { useEffect, useState } from "react";
import type { IModulo } from "../../models/modulo.model";
import { moduloSchema } from "../../models/modulo.model";
import { modulosService } from "../../services/modulo.service";
import { cursosService } from "../../services/curso.service";
import type { ICurso } from "../../models/curso.model";
import { ModuloForm } from "./ModuloForm";
import { ModuloTable } from "./ModuloTable";

export const ModulosPages = () => {
    const [modulo, setModulo] = useState<IModulo | null>(null);
    const [lista, setLista] = useState<IModulo[]>([]);
    const [cursos, setCursos] = useState<ICurso[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        modulosService.findAll().then(setLista).catch(console.error);
        cursosService.findAll().then(setCursos).catch(console.error);
    }, []);

    const limpar = () => { setModulo(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: IModulo): IModulo | null => {
        setErrors({});
        const result = moduloSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data as IModulo;
    };

    const handleSave = async (dados: IModulo) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await modulosService.update(validado.id, validado);
                setLista(prev => prev.map(m => m.id === validado.id ? atualizado : m));
            } else {
                const novo = await modulosService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await modulosService.delete(id);
            setLista(prev => prev.filter(m => m.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Módulos</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <ModuloForm
                        key={modulo ? modulo.id : `new-${keyReiniciar}`}
                        modulo={modulo}
                        cursos={cursos}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <ModuloTable
                        modulos={lista}
                        cursos={cursos}
                        onEdit={m => { setModulo(m); setErrors({}); }}
                        onDelete={handleDelete}
                        moduloEmEdicao={modulo}
                    />
                </div>
            </div>
        </div>
    );
};
