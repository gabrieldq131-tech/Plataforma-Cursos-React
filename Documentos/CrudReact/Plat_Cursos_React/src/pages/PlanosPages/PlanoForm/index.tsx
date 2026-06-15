import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IPlano } from "../../../models/plano.model";

interface PlanoFormProps {
    plano: IPlano | null;
    onSave: (plano: IPlano) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const PlanoForm = ({ plano = null, onSave, onCancel, errors = {} }: PlanoFormProps) => {
    const [form, setForm] = useState<IPlano>(plano || { nome: '', descricao: '', preco: 0, duracaoMeses: 1 });

    const set = (field: keyof IPlano, value: string | number) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Plano' : 'Novo Plano'}</h6>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.nome ? 'is-invalid' : ''}`}
                        placeholder="Nome do plano" value={form.nome}
                        onChange={e => set('nome', e.target.value)} />
                    {errors.nome && <div className="invalid-feedback">{errors.nome}</div>}
                </div>

                <div className="mb-2">
                    <textarea className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
                        placeholder="Descrição" rows={2} value={form.descricao}
                        onChange={e => set('descricao', e.target.value)} />
                    {errors.descricao && <div className="invalid-feedback">{errors.descricao}</div>}
                </div>

                <div className="row g-2 mb-3">
                    <div className="col-6">
                        <input type="number" step="0.01" className={`form-control ${errors.preco ? 'is-invalid' : ''}`}
                            placeholder="Preço (R$)" value={form.preco}
                            onChange={e => set('preco', Number(e.target.value))} />
                        {errors.preco && <div className="invalid-feedback">{errors.preco}</div>}
                    </div>
                    <div className="col-6">
                        <input type="number" className={`form-control ${errors.duracaoMeses ? 'is-invalid' : ''}`}
                            placeholder="Duração (meses)" value={form.duracaoMeses}
                            onChange={e => set('duracaoMeses', Number(e.target.value))} />
                        {errors.duracaoMeses && <div className="invalid-feedback">{errors.duracaoMeses}</div>}
                    </div>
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
