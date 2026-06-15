import { useEffect, useState } from "react";
import type { IPagamento } from "../../models/pagamento.model";
import { pagamentoSchema } from "../../models/pagamento.model";
import { pagamentosService } from "../../services/pagamento.service";
import { assinaturasService } from "../../services/assinatura.service";
import type { IAssinatura } from "../../models/assinatura.model";
import { PagamentoForm } from "./PagamentoForm";
import { PagamentoTable } from "./PagamentoTable";

export const PagamentosPages = () => {
    const [pagamento, setPagamento] = useState<IPagamento | null>(null);
    const [lista, setLista] = useState<IPagamento[]>([]);
    const [assinaturas, setAssinaturas] = useState<IAssinatura[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        pagamentosService.findAll().then(setLista).catch(console.error);
        assinaturasService.findAll().then(setAssinaturas).catch(console.error);
    }, []);

    const limpar = () => { setPagamento(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: IPagamento): IPagamento | null => {
        setErrors({});
        const result = pagamentoSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data as IPagamento;
    };

    const handleSave = async (dados: IPagamento) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await pagamentosService.update(validado.id, validado);
                setLista(prev => prev.map(p => p.id === validado.id ? atualizado : p));
            } else {
                const novo = await pagamentosService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await pagamentosService.delete(id);
            setLista(prev => prev.filter(p => p.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Pagamentos</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <PagamentoForm
                        key={pagamento ? pagamento.id : `new-${keyReiniciar}`}
                        pagamento={pagamento}
                        assinaturas={assinaturas}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <PagamentoTable
                        pagamentos={lista}
                        assinaturas={assinaturas}
                        onEdit={p => { setPagamento(p); setErrors({}); }}
                        onDelete={handleDelete}
                        pagamentoEmEdicao={pagamento}
                    />
                </div>
            </div>
        </div>
    );
};
