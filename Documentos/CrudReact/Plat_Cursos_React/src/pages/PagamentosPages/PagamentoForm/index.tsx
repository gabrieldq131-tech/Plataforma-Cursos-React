import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IPagamento } from "../../../models/pagamento.model";
import type { IAssinatura } from "../../../models/assinatura.model";

interface PagamentoFormProps {
    pagamento: IPagamento | null;
    assinaturas: IAssinatura[];
    onSave: (pagamento: IPagamento) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

const METODOS = ['Cartão de Crédito', 'Cartão de Débito', 'PIX', 'Boleto'];

export const PagamentoForm = ({ pagamento = null, assinaturas, onSave, onCancel, errors = {} }: PagamentoFormProps) => {
    const [form, setForm] = useState<IPagamento>(pagamento || {
        idAssinatura: '',
        valorPago: 0,
        dataPagamento: new Date().toISOString().split('T')[0],
        metodoPagamento: 'PIX',
        idTransacaoGateway: '',
        dataFim: '',
    });

    const set = (field: keyof IPagamento, value: string | number) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Pagamento' : 'Novo Pagamento'}</h6>

                <div className="mb-2">
                    <select className={`form-select ${errors.idAssinatura ? 'is-invalid' : ''}`}
                        value={form.idAssinatura} onChange={e => set('idAssinatura', e.target.value)}>
                        <option value="">Selecione uma assinatura</option>
                        {assinaturas.map(a => <option key={a.id} value={a.id}>Assinatura #{a.id}</option>)}
                    </select>
                    {errors.idAssinatura && <div className="invalid-feedback">{errors.idAssinatura}</div>}
                </div>

                <div className="mb-2">
                    <input type="number" step="0.01" className={`form-control ${errors.valorPago ? 'is-invalid' : ''}`}
                        placeholder="Valor pago (R$)" value={form.valorPago}
                        onChange={e => set('valorPago', Number(e.target.value))} />
                    {errors.valorPago && <div className="invalid-feedback">{errors.valorPago}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.metodoPagamento ? 'is-invalid' : ''}`}
                        value={form.metodoPagamento} onChange={e => set('metodoPagamento', e.target.value)}>
                        {METODOS.map(m => <option key={m} value={m}>{m}</option>)}
                    </select>
                    {errors.metodoPagamento && <div className="invalid-feedback">{errors.metodoPagamento}</div>}
                </div>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.idTransacaoGateway ? 'is-invalid' : ''}`}
                        placeholder="ID da Transação" value={form.idTransacaoGateway}
                        onChange={e => set('idTransacaoGateway', e.target.value)} />
                    {errors.idTransacaoGateway && <div className="invalid-feedback">{errors.idTransacaoGateway}</div>}
                </div>

                <div className="mb-2">
                    <label className="form-label small">Data do Pagamento</label>
                    <input type="date" className={`form-control ${errors.dataPagamento ? 'is-invalid' : ''}`}
                        value={form.dataPagamento} onChange={e => set('dataPagamento', e.target.value)} />
                    {errors.dataPagamento && <div className="invalid-feedback">{errors.dataPagamento}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label small">Data de Fim</label>
                    <input type="date" className={`form-control ${errors.dataFim ? 'is-invalid' : ''}`}
                        value={form.dataFim} onChange={e => set('dataFim', e.target.value)} />
                    {errors.dataFim && <div className="invalid-feedback">{errors.dataFim}</div>}
                </div>

                <div className="row g-2">
                    <div className="col-6">
                        <Button value="Salvar" variant="primary" onClick={() => onSave(form)} />
                    </div>
                    <div className="col-6">
                        <Button value="Cancelar" variant="secondary" onClick={onCancel} />
                    </div>
                </div>
            </div>
        </div>
    );
};
