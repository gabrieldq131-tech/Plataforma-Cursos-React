import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IModulo } from "../../../models/modulo.model";
import type { ICurso } from "../../../models/curso.model";

interface ModuloFormProps {
    modulo: IModulo | null;
    cursos: ICurso[];
    onSave: (modulo: IModulo) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const ModuloForm = ({ modulo = null, cursos, onSave, onCancel, errors = {} }: ModuloFormProps) => {
    const [form, setForm] = useState<IModulo>(modulo || { idCurso: '', titulo: '', ordem: 1 });

    const set = (field: keyof IModulo, value: string | number) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Módulo' : 'Novo Módulo'}</h6>

                <div className="mb-2">
                    <select className={`form-select ${errors.idCurso ? 'is-invalid' : ''}`}
                        value={form.idCurso} onChange={e => set('idCurso', e.target.value)}>
                        <option value="">Selecione um curso</option>
                        {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
                    </select>
                    {errors.idCurso && <div className="invalid-feedback">{errors.idCurso}</div>}
                </div>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
                        placeholder="Título do módulo" value={form.titulo}
                        onChange={e => set('titulo', e.target.value)} />
                    {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
                </div>

                <div className="mb-3">
                    <input type="number" className={`form-control ${errors.ordem ? 'is-invalid' : ''}`}
                        placeholder="Ordem" value={form.ordem}
                        onChange={e => set('ordem', Number(e.target.value))} />
                    {errors.ordem && <div className="invalid-feedback">{errors.ordem}</div>}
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
