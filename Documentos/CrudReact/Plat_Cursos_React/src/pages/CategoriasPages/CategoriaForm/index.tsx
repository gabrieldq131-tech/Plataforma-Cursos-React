import { useState } from "react";
import { Button } from "../../../components/Button";
import type { ICategoria } from "../../../models/categoria.model";

interface CategoriaFormProps {
    categoria: ICategoria | null;
    onSave: (categoria: ICategoria) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const CategoriaForm = ({ categoria = null, onSave, onCancel, errors = {} }: CategoriaFormProps) => {
    const [form, setForm] = useState<ICategoria>(categoria || { nome: '', descricao: '' });

    const set = (field: keyof ICategoria, value: string) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Categoria' : 'Nova Categoria'}</h6>

                <div className="mb-2">
                    <input
                        type="text"
                        className={`form-control ${errors.nome ? 'is-invalid' : ''}`}
                        placeholder="Nome da categoria"
                        value={form.nome}
                        onChange={e => set('nome', e.target.value)}
                    />
                    {errors.nome && <div className="invalid-feedback">{errors.nome}</div>}
                </div>

                <div className="mb-3">
                    <textarea
                        className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
                        placeholder="Descrição"
                        rows={3}
                        value={form.descricao}
                        onChange={e => set('descricao', e.target.value)}
                    />
                    {errors.descricao && <div className="invalid-feedback">{errors.descricao}</div>}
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
