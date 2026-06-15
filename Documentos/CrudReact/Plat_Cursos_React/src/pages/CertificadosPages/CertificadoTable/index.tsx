import type { ICertificado } from "../../../models/certificado.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { ICurso } from "../../../models/curso.model";
import type { ITrilha } from "../../../models/trilha.model";

interface CertificadoTableProps {
    certificados: ICertificado[];
    usuarios: IUsuario[];
    cursos: ICurso[];
    trilhas: ITrilha[];
    onEdit: (cert: ICertificado) => void;
    onDelete: (id: string) => void;
    certEmEdicao: ICertificado | null;
}

export const CertificadoTable = ({ certificados, usuarios, cursos, trilhas, onEdit, onDelete, certEmEdicao }: CertificadoTableProps) => {
    const desabilitado = !!certEmEdicao;
    const nomeUsuario = (id: string) => usuarios.find(u => u.id === id)?.nome || id;
    const nomeCurso = (id: string) => cursos.find(c => c.id === id)?.titulo || id;
    const nomeTrilha = (id?: string) => id ? (trilhas.find(t => t.id === id)?.titulo || id) : '—';

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Usuário</th>
                    <th>Curso</th>
                    <th>Trilha</th>
                    <th>Código</th>
                    <th>Emissão</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {certificados.map((c, i) => (
                    <tr key={c.id}>
                        <td>{i + 1}</td>
                        <td>{nomeUsuario(c.idUsuario)}</td>
                        <td>{nomeCurso(c.idCurso)}</td>
                        <td>{nomeTrilha(c.idTrilha)}</td>
                        <td><code>{c.codigoVerificacao}</code></td>
                        <td>{c.dataEmissao}</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(c)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(c.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {certificados.length === 0 && (
                    <tr><td colSpan={7} className="text-center text-muted">Nenhum certificado cadastrado.</td></tr>
                )}
            </tbody>
        </table>
    );
};
