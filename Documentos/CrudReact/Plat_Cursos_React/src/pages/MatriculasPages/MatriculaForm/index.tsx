import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IMatricula } from "../../../models/matricula.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { ICurso } from "../../../models/curso.model";

interface MatriculaFormProps {
    matricula: IMatricula | null;
    usuarios: IUsuario[];
    cursos: ICurso[];
    onSave: (matricula: IMatricula) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const MatriculaForm = ({ matricula = null, usuarios, cursos, onSave, onCancel, errors = {} }: MatriculaFormProps) => {
    const [form, setForm] = useState<IMatricula>(matricula || {
        idUsuario: '',
        idCurso: '',
        dataMatricula: new Date().toISOString().split('T')[0],
        dataConclusao: '',
    });

    const set = (field: keyof IMatricula, value: string) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Matrícula' : 'Nova Matrícula'}</h6>

                <div className="mb-2">
                    <select className={`form-select ${errors.idUsuario ? 'is-invalid' : ''}`}
                        value={form.idUsuario} onChange={e => set('idUsuario', e.target.value)}>
                        <option value="">Selecione um usuário</option>
                        {usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
                    </select>
                    {errors.idUsuario && <div className="invalid-feedback">{errors.idUsuario}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.idCurso ? 'is-invalid' : ''}`}
                        value={form.idCurso} onChange={e => set('idCurso', e.target.value)}>
                        <option value="">Selecione um curso</option>
                        {cursos.map(c => <option key={c.id} value={c.id}>{c.titulo}</option>)}
                    </select>
                    {errors.idCurso && <div className="invalid-feedback">{errors.idCurso}</div>}
                </div>

                <div className="mb-2">
                    <label className="form-label small">Data de Matrícula</label>
                    <input type="date" className={`form-control ${errors.dataMatricula ? 'is-invalid' : ''}`}
                        value={form.dataMatricula} onChange={e => set('dataMatricula', e.target.value)} />
                    {errors.dataMatricula && <div className="invalid-feedback">{errors.dataMatricula}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label small">Data de Conclusão (opcional)</label>
                    <input type="date" className="form-control"
                        value={form.dataConclusao || ''} onChange={e => set('dataConclusao', e.target.value)} />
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
