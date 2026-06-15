import { useEffect, useState } from "react";
import type { IAssinatura } from "../../models/assinatura.model";
import { assinaturaSchema } from "../../models/assinatura.model";
import { assinaturasService } from "../../services/assinatura.service";
import { usuariosService } from "../../services/usuario.service";
import { planosService } from "../../services/plano.service";
import type { IUsuario } from "../../models/usuario.model";
import type { IPlano } from "../../models/plano.model";
import { AssinaturaForm } from "./AssinaturaForm";
import { AssinaturaTable } from "./AssinaturaTable";

export const AssinaturasPages = () => {
    const [assinatura, setAssinatura] = useState<IAssinatura | null>(null);
    const [lista, setLista] = useState<IAssinatura[]>([]);
    const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
    const [planos, setPlanos] = useState<IPlano[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        assinaturasService.findAll().then(setLista).catch(console.error);
        usuariosService.findAll().then(setUsuarios).catch(console.error);
        planosService.findAll().then(setPlanos).catch(console.error);
    }, []);

    const limpar = () => { setAssinatura(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: IAssinatura): IAssinatura | null => {
        setErrors({});
        const result = assinaturaSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: IAssinatura) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await assinaturasService.update(validado.id, validado);
                setLista(prev => prev.map(a => a.id === validado.id ? atualizado : a));
            } else {
                const novo = await assinaturasService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await assinaturasService.delete(id);
            setLista(prev => prev.filter(a => a.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Assinaturas</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <AssinaturaForm
                        key={assinatura ? assinatura.id : `new-${keyReiniciar}`}
                        assinatura={assinatura}
                        usuarios={usuarios}
                        planos={planos}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <AssinaturaTable
                        assinaturas={lista}
                        usuarios={usuarios}
                        planos={planos}
                        onEdit={a => { setAssinatura(a); setErrors({}); }}
                        onDelete={handleDelete}
                        assinaturaEmEdicao={assinatura}
                    />
                </div>
            </div>
        </div>
    );
};
