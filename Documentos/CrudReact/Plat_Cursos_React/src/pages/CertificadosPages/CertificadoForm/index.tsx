import { useState } from "react";
import { Button } from "../../../components/Button";
import type { ICertificado } from "../../../models/certificado.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { ICurso } from "../../../models/curso.model";
import type { ITrilha } from "../../../models/trilha.model";

interface CertificadoFormProps {
    certificado: ICertificado | null;
    usuarios: IUsuario[];
    cursos: ICurso[];
    trilhas: ITrilha[];
    onSave: (certificado: ICertificado) => void;
    onCancel: () => void;
    errors?: Record<string, string>;
}

export const CertificadoForm = ({ certificado = null, usuarios, cursos, trilhas, onSave, onCancel, errors = {} }: CertificadoFormProps) => {
    const [form, setForm] = useState<ICertificado>(certificado || {
        idUsuario: '',
        idCurso: '',
        idTrilha: '',
        codigoVerificacao: `CERT-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
        dataEmissao: new Date().toISOString().split('T')[0],
    });

    const set = (field: keyof ICertificado, value: string) =>
        setForm(prev => ({ ...prev, [field]: value }));

    return (
        <div className="card shadow-sm">
            <div className="card-body">
                <h6 className="card-title fw-semibold mb-3">{form.id ? 'Editar Certificado' : 'Novo Certificado'}</h6>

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
                    <select className="form-select" value={form.idTrilha || ''}
                        onChange={e => set('idTrilha', e.target.value)}>
                        <option value="">Nenhuma trilha (opcional)</option>
                        {trilhas.map(t => <option key={t.id} value={t.id}>{t.titulo}</option>)}
                    </select>
                </div>

                <div className="mb-2">
                    <input type="text" className={`form-control ${errors.codigoVerificacao ? 'is-invalid' : ''}`}
                        placeholder="Código de verificação" value={form.codigoVerificacao}
                        onChange={e => set('codigoVerificacao', e.target.value)} />
                    {errors.codigoVerificacao && <div className="invalid-feedback">{errors.codigoVerificacao}</div>}
                </div>

                <div className="mb-3">
                    <label className="form-label small">Data de Emissão</label>
                    <input type="date" className={`form-control ${errors.dataEmissao ? 'is-invalid' : ''}`}
                        value={form.dataEmissao} onChange={e => set('dataEmissao', e.target.value)} />
                    {errors.dataEmissao && <div className="invalid-feedback">{errors.dataEmissao}</div>}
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
