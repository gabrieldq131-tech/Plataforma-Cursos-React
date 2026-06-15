import { useState } from "react";
import { Button } from "../../../components/Button";
import type { ICurso } from "../../../models/curso.model";
import type { ICategoria } from "../../../models/categoria.model";
import type { IUsuario } from "../../../models/usuario.model";

interface CursoFormProps {
    curso: ICurso | null;
    categorias: ICategoria[];
    instrutores: IUsuario[];
    onSave: (curso: ICurso) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const CursoForm = ({ curso = null, categorias, instrutores, onSave, onCancel, errors = {} }: CursoFormProps) => {
    const [form, setForm] = useState<ICurso>(curso || {
        titulo: '',
        descricao: '',
        idInstrutor: '',
        idCategoria: '',
        nivel: 'Iniciante',
        dataPublicacao: '',
        totalAulas: 0,
        totalHoras: 0,
    });

    const set = (field: keyof ICurso, value: string | number) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Curso' : 'Novo Curso'}</h6>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
                        placeholder="Título" value={form.titulo} onChange={e => set('titulo', e.target.value)} />
                    {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
                </div>

                <div className="mb-2">
                    <textarea className={`form-control ${errors.descricao ? 'is-invalid' : ''}`}
                        placeholder="Descrição" rows={2} value={form.descricao}
                        onChange={e => set('descricao', e.target.value)} />
                    {errors.descricao && <div className="invalid-feedback">{errors.descricao}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.idInstrutor ? 'is-invalid' : ''}`}
                        value={form.idInstrutor} onChange={e => set('idInstrutor', e.target.value)}>
                        <option value="">Selecione um instrutor</option>
                        {instrutores.map(u => <option key={u.id} value={u.id}>{u.nome}</option>)}
                    </select>
                    {errors.idInstrutor && <div className="invalid-feedback">{errors.idInstrutor}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.idCategoria ? 'is-invalid' : ''}`}
                        value={form.idCategoria} onChange={e => set('idCategoria', e.target.value)}>
                        <option value="">Selecione uma categoria</option>
                        {categorias.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}
                    </select>
                    {errors.idCategoria && <div className="invalid-feedback">{errors.idCategoria}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.nivel ? 'is-invalid' : ''}`}
                        value={form.nivel} onChange={e => set('nivel', e.target.value as ICurso['nivel'])}>
                        <option value="Iniciante">Iniciante</option>
                        <option value="Intermediário">Intermediário</option>
                        <option value="Avançado">Avançado</option>
                    </select>
                    {errors.nivel && <div className="invalid-feedback">{errors.nivel}</div>}
                </div>

                <div className="mb-2">
                    <input type="date" className={`form-control ${errors.dataPublicacao ? 'is-invalid' : ''}`}
                        value={form.dataPublicacao} onChange={e => set('dataPublicacao', e.target.value)} />
                    {errors.dataPublicacao && <div className="invalid-feedback">{errors.dataPublicacao}</div>}
                </div>

                <div className="row g-2 mb-3">
                    <div className="col-6">
                        <input type="number" className={`form-control ${errors.totalAulas ? 'is-invalid' : ''}`}
                            placeholder="Total de aulas" value={form.totalAulas}
                            onChange={e => set('totalAulas', Number(e.target.value))} />
                        {errors.totalAulas && <div className="invalid-feedback">{errors.totalAulas}</div>}
                    </div>
                    <div className="col-6">
                        <input type="number" className={`form-control ${errors.totalHoras ? 'is-invalid' : ''}`}
                            placeholder="Total de horas" value={form.totalHoras}
                            onChange={e => set('totalHoras', Number(e.target.value))} />
                        {errors.totalHoras && <div className="invalid-feedback">{errors.totalHoras}</div>}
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
