import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IAvaliacao } from "../../../models/avaliacao.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { ICurso } from "../../../models/curso.model";

interface Props {
    avaliacao: IAvaliacao | null;
    usuarios: IUsuario[];
    cursos: ICurso[];
    onSave: (a: IAvaliacao) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const AvaliacaoForm = ({ avaliacao = null, usuarios, cursos, onSave, onCancel, errors = {} }: Props) => {
    const [form, setForm] = useState<IAvaliacao>(avaliacao || {
        idUsuario: '',
        idCurso: '',
        nota: 5,
        comentario: '',
        dataAvaliacao: new Date().toISOString().split('T')[0],
    });

    const set = (field: keyof IAvaliacao, value: string | number) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="fw-semibold mb-3">{form.id ? 'Editar Avaliação' : 'Nova Avaliação'}</h6>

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
                    <label className="form-label small">Nota (1 a 5)</label>
                    <div className="d-flex gap-2 align-items-center">
                        {[1, 2, 3, 4, 5].map(n => (
                            <button
                                key={n}
                                type="button"
                                className={`btn btn-sm ${form.nota >= n ? 'btn-warning' : 'btn-outline-warning'}`}
                                onClick={() => set('nota', n)}
                            >
                                <i className="bi bi-star-fill"></i> {n}
                            </button>
                        ))}
                    </div>
                    {errors.nota && <div className="text-danger small mt-1">{errors.nota}</div>}
                </div>

                <div className="mb-2">
                    <textarea className="form-control" placeholder="Comentário (opcional)" rows={2}
                        value={form.comentario || ''}
                        onChange={e => set('comentario', e.target.value)} />
                </div>

                <div className="mb-3">
                    <label className="form-label small">Data da Avaliação</label>
                    <input type="date" className={`form-control ${errors.dataAvaliacao ? 'is-invalid' : ''}`}
                        value={form.dataAvaliacao} onChange={e => set('dataAvaliacao', e.target.value)} />
                    {errors.dataAvaliacao && <div className="invalid-feedback">{errors.dataAvaliacao}</div>}
                </div>

                <div className="row g-2">
                    <div className="col-6"><Button value="Salvar" variant="primary" onClick={() => onSave(form)} /></div>
                    <div className="col-6"><Button value="Cancelar" variant="secondary" onClick={onCancel} /></div>
                </div>
            </div>
        </div>
    );
};
