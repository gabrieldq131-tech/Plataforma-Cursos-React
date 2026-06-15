import { useState } from "react";
import { Button } from "../../../components/Button";
import type { IAula } from "../../../models/aula.model";
import type { IModulo } from "../../../models/modulo.model";

interface AulaFormProps {
    aula: IAula | null;
    modulos: IModulo[];
    onSave: (aula: IAula) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const AulaForm = ({ aula = null, modulos, onSave, onCancel, errors = {} }: AulaFormProps) => {
    const [form, setForm] = useState<IAula>(aula || {
        idModulo: '',
        titulo: '',
        tipoConteudo: 'Video',
        urlConteudo: '',
        duracaoMinutos: 1,
        ordem: 1,
    });

    const set = (field: keyof IAula, value: string | number) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Aula' : 'Nova Aula'}</h6>

                <div className="mb-2">
                    <select className={`form-select ${errors.idModulo ? 'is-invalid' : ''}`}
                        value={form.idModulo} onChange={e => set('idModulo', e.target.value)}>
                        <option value="">Selecione um módulo</option>
                        {modulos.map(m => <option key={m.id} value={m.id}>{m.titulo}</option>)}
                    </select>
                    {errors.idModulo && <div className="invalid-feedback">{errors.idModulo}</div>}
                </div>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
                        placeholder="Título da aula" value={form.titulo}
                        onChange={e => set('titulo', e.target.value)} />
                    {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
                </div>

                <div className="mb-2">
                    <select className={`form-select ${errors.tipoConteudo ? 'is-invalid' : ''}`}
                        value={form.tipoConteudo} onChange={e => set('tipoConteudo', e.target.value as IAula['tipoConteudo'])}>
                        <option value="Video">Vídeo</option>
                        <option value="Texto">Texto</option>
                        <option value="Quiz">Quiz</option>
                    </select>
                    {errors.tipoConteudo && <div className="invalid-feedback">{errors.tipoConteudo}</div>}
                </div>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.urlConteudo ? 'is-invalid' : ''}`}
                        placeholder="URL do conteúdo" value={form.urlConteudo}
                        onChange={e => set('urlConteudo', e.target.value)} />
                    {errors.urlConteudo && <div className="invalid-feedback">{errors.urlConteudo}</div>}
                </div>

                <div className="row g-2 mb-3">
                    <div className="col-6">
                        <input type="number" className={`form-control ${errors.duracaoMinutos ? 'is-invalid' : ''}`}
                            placeholder="Duração (min)" value={form.duracaoMinutos}
                            onChange={e => set('duracaoMinutos', Number(e.target.value))} />
                        {errors.duracaoMinutos && <div className="invalid-feedback">{errors.duracaoMinutos}</div>}
                    </div>
                    <div className="col-6">
                        <input type="number" className={`form-control ${errors.ordem ? 'is-invalid' : ''}`}
                            placeholder="Ordem" value={form.ordem}
                            onChange={e => set('ordem', Number(e.target.value))} />
                        {errors.ordem && <div className="invalid-feedback">{errors.ordem}</div>}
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
