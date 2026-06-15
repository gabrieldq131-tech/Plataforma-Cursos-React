import { useEffect, useState } from "react";
import type { IAula } from "../../models/aula.model";
import { aulaSchema } from "../../models/aula.model";
import { aulasService } from "../../services/aula.service";
import { modulosService } from "../../services/modulo.service";
import type { IModulo } from "../../models/modulo.model";
import { AulaForm } from "./AulaForm";
import { AulaTable } from "./AulaTable";

export const AulasPages = () => {
    const [aula, setAula] = useState<IAula | null>(null);
    const [lista, setLista] = useState<IAula[]>([]);
    const [modulos, setModulos] = useState<IModulo[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        aulasService.findAll().then(setLista).catch(console.error);
        modulosService.findAll().then(setModulos).catch(console.error);
    }, []);

    const limpar = () => { setAula(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: IAula): IAula | null => {
        setErrors({});
        const result = aulaSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data as IAula;
    };

    const handleSave = async (dados: IAula) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await aulasService.update(validado.id, validado);
                setLista(prev => prev.map(a => a.id === validado.id ? atualizado : a));
            } else {
                const novo = await aulasService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await aulasService.delete(id);
            setLista(prev => prev.filter(a => a.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Aulas</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <AulaForm
                        key={aula ? aula.id : `new-${keyReiniciar}`}
                        aula={aula}
                        modulos={modulos}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <AulaTable
                        aulas={lista}
                        modulos={modulos}
                        onEdit={a => { setAula(a); setErrors({}); }}
                        onDelete={handleDelete}
                        aulaEmEdicao={aula}
                    />
                </div>
            </div>
        </div>
    );
};
