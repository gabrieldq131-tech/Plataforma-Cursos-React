import { useEffect, useState } from "react";
import type { IPlano } from "../../models/plano.model";
import { planoSchema } from "../../models/plano.model";
import { planosService } from "../../services/plano.service";
import { PlanoForm } from "./PlanoForm";
import { PlanoTable } from "./PlanoTable";

export const PlanosPages = () => {
    const [plano, setPlano] = useState<IPlano | null>(null);
    const [lista, setLista] = useState<IPlano[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        planosService.findAll().then(setLista).catch(console.error);
    }, []);

    const limpar = () => { setPlano(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: IPlano): IPlano | null => {
        setErrors({});
        const result = planoSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data as IPlano;
    };

    const handleSave = async (dados: IPlano) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await planosService.update(validado.id, validado);
                setLista(prev => prev.map(p => p.id === validado.id ? atualizado : p));
            } else {
                const novo = await planosService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await planosService.delete(id);
            setLista(prev => prev.filter(p => p.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Planos</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <PlanoForm
                        key={plano ? plano.id : `new-${keyReiniciar}`}
                        plano={plano}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <PlanoTable
                        planos={lista}
                        onEdit={p => { setPlano(p); setErrors({}); }}
                        onDelete={handleDelete}
                        planoEmEdicao={plano}
                    />
                </div>
            </div>
        </div>
    );
};
