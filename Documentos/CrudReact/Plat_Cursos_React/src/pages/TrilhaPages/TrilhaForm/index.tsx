import { useState } from "react";
import { Button } from "../../../components/Button";
import type { ITrilha } from "../../../models/trilha.model";
import type { ICategoria } from "../../../models/categoria.model";

interface TrilhaFormProps {
    trilha: ITrilha | null;
    categorias: ICategoria[];
    onSave: (trilha: ITrilha) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const TrilhaForm = ({ trilha = null, categorias, onSave, onCancel, errors = {} }: TrilhaFormProps) => {
    const [form, setForm] = useState<ITrilha>(trilha || {
        titulo: '',
        descricao: '',
        idCategoria: '',
    });

    const handleChange = (field: keyof ITrilha, value: string) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Trilha' : 'Nova Trilha'}</h6>

                <div className="mb-2">
                    <input
                        type="text"
                        className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
                        placeholder="Título da trilha"
                        value={form.titulo}
                        onChange={e => handleChange('titulo', e.target.value)}
                    />
                    {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
                </div>

                <div className="mb-2">
                    <textarea
                        className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
                        placeholder="Descrição"
                        rows={3}
                        value={form.descricao}
                        onChange={e => handleChange('descricao', e.target.value)}
                    />
                    {errors.descricao && <div className="invalid-feedback">{errors.descricao}</div>}
                </div>

                <div className="mb-3">
                    <select
                        className={`form-select ${errors.idCategoria ? 'is-invalid' : ''}`}
                        value={form.idCategoria}
                        onChange={e => handleChange('idCategoria', e.target.value)}
                    >
                        <option value="">Selecione uma categoria</option>
                        {categorias.map(c => (
                            <option key={c.id} value={c.id}>{c.nome}</option>
                        ))}
                    </select>
                    {errors.idCategoria && <div className="invalid-feedback">{errors.idCategoria}</div>}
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
