import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IAssinatura } from "../../../models/assinatura.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { IPlano } from "../../../models/plano.model";

interface AssinaturaFormProps {
    assinatura: IAssinatura | null;
    usuarios: IUsuario[];
    planos: IPlano[];
    onSave: (assinatura: IAssinatura) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const AssinaturaForm = ({ assinatura = null, usuarios, planos, onSave, onCancel, errors = {} }: AssinaturaFormProps) => {
    const [form, setForm] = useState<IAssinatura>(assinatura || {
        idUsuario: '',
        idPlano: '',
        dataInicio: new Date().toISOString().split('T')[0],
        dataFim: '',
    });

    const set = (field: keyof IAssinatura, value: string) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Assinatura' : 'Nova Assinatura'}</h6>

                <div className="mb-2">
                    <select className={`form-select ${errors.idUsuario ? 'is-invalid' : ''}`}
                        value={form.idUsuario} onChange={e => set('idUsuario', e.target.value)}>
                        <option value="">Selecione um usuário</option>
                        {usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
                    </select>
                    {errors.idUsuario && <div className="invalid-feedback">{errors.idUsuario}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.idPlano ? 'is-invalid' : ''}`}
                        value={form.idPlano} onChange={e => set('idPlano', e.target.value)}>
                        <option value="">Selecione um plano</option>
                        {planos.map(p => <option key={p.id} value={p.id}>{p.nome} — R$ {Number(p.preco).toFixed(2)}</option>)}
                    </select>
                    {errors.idPlano && <div className="invalid-feedback">{errors.idPlano}</div>}
                </div>

                <div className="mb-2">
                    <label className="form-label small">Data de Início</label>
                    <input type="date" className={`form-control ${errors.dataInicio ? 'is-invalid' : ''}`}
                        value={form.dataInicio} onChange={e => set('dataInicio', e.target.value)} />
                    {errors.dataInicio && <div className="invalid-feedback">{errors.dataInicio}</div>}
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
