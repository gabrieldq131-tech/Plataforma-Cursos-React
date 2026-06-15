import type { IMatricula } from "../../../models/matricula.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { ICurso } from "../../../models/curso.model";

interface MatriculaTableProps {
    matriculas: IMatricula[];
    usuarios: IUsuario[];
    cursos: ICurso[];
    onEdit: (matricula: IMatricula) => void;
    onDelete: (id: string) => void;
    matriculaEmEdicao: IMatricula | null;
}

export const MatriculaTable = ({ matriculas, usuarios, cursos, onEdit, onDelete, matriculaEmEdicao }: MatriculaTableProps) => {
    const desabilitado = !!matriculaEmEdicao;
    const nomeUsuario = (id: string) => usuarios.find(u => u.id === id)?.nome || id;
    const nomeCurso = (id: string) => cursos.find(c => c.id === id)?.titulo || id;

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Usuário</th>
                    <th>Curso</th>
                    <th>Data Matrícula</th>
                    <th>Conclusão</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {matriculas.map((m, i) => (
                    <tr key={m.id}>
                        <td>{i + 1}</td>
                        <td>{nomeUsuario(m.idUsuario)}</td>
                        <td>{nomeCurso(m.idCurso)}</td>
                        <td>{m.dataMatricula}</td>
                        <td>{m.dataConclusao || <span className="text-muted">—</span>}</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(m)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(m.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {matriculas.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-muted">Nenhuma matrícula cadastrada.</td></tr>
                )}
            </tbody>
        </table>
    );
};
