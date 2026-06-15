import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IProgressoAula } from "../../../models/progresso_aula.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { IAula } from "../../../models/aula.model";

interface Props {
    progresso: IProgressoAula | null;
    usuarios: IUsuario[];
    aulas: IAula[];
    onSave: (p: IProgressoAula) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const ProgressoAulaForm = ({ progresso = null, usuarios, aulas, onSave, onCancel, errors = {} }: Props) => {
    const [form, setForm] = useState<IProgressoAula>(progresso || {
        idUsuario: '',
        idAula: '',
        dataConclusao: new Date().toISOString().split('T')[0],
        status: 'Em andamento',
    });

    const set = (field: keyof IProgressoAula, value: string) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="fw-semibold mb-3">{form.id ? 'Editar Progresso' : 'Novo Progresso'}</h6>

                <div className="mb-2">
                    <select className={`form-select ${errors.idUsuario ? 'is-invalid' : ''}`}
                        value={form.idUsuario} onChange={e => set('idUsuario', e.target.value)}>
                        <option value="">Selecione um usuário</option>
                        {usuarios.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
                    </select>
                    {errors.idUsuario && <div className="invalid-feedback">{errors.idUsuario}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.idAula ? 'is-invalid' : ''}`}
                        value={form.idAula} onChange={e => set('idAula', e.target.value)}>
                        <option value="">Selecione uma aula</option>
                        {aulas.map(a => <option key={a.id} value={a.id}>{a.titulo}</option>)}
                    </select>
                    {errors.idAula && <div className="invalid-feedback">{errors.idAula}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.status ? 'is-invalid' : ''}`}
                        value={form.status} onChange={e => set('status', e.target.value as IProgressoAula['status'])}>
                        <option value="Em andamento">Em andamento</option>
                        <option value="Concluído">Concluído</option>
                    </select>
                    {errors.status && <div className="invalid-feedback">{errors.status}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label small">Data de Conclusão</label>
                    <input type="date" className={`form-control ${errors.dataConclusao ? 'is-invalid' : ''}`}
                        value={form.dataConclusao} onChange={e => set('dataConclusao', e.target.value)} />
                    {errors.dataConclusao && <div className="invalid-feedback">{errors.dataConclusao}</div>}
                </div>

                <div className="row g-2">
                    <div className="col-6"><Button value="Salvar" variant="primary" onClick={() => onSave(form)} /></div>
                    <div className="col-6"><Button value="Cancelar" variant="secondary" onClick={onCancel} /></div>
                </div>
            </div>
        </div>
    );
};
