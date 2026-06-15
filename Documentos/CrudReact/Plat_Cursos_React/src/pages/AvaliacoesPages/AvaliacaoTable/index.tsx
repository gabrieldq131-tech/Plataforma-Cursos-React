import type { IAvaliacao } from "../../../models/avaliacao.model";
import type { IUsuario } from "../../../models/usuario.model";
import type { ICurso } from "../../../models/curso.model";

interface Props {
    avaliacoes: IAvaliacao[];
    usuarios: IUsuario[];
    cursos: ICurso[];
    onEdit: (a: IAvaliacao) => void;
    onDelete: (id: string) => void;
    emEdicao: IAvaliacao | null;
}

export const AvaliacaoTable = ({ avaliacoes, usuarios, cursos, onEdit, onDelete, emEdicao }: Props) => {
    const desabilitado = !!emEdicao;
    const nomeUsuario = (id: string) => usuarios.find(u => u.id === id)?.nome || id;
    const nomeCurso = (id: string) => cursos.find(c => c.id === id)?.titulo || id;

    const estrelas = (nota: number) =>
        Array.from({ length: 5 }, (_, i) => (
            <i key={i} className={`bi bi-star-fill ${i < nota ? 'text-warning' : 'text-muted opacity-25'}`}></i>
        ));

    return (
        <table className="table table-striped table-bordered align-middle">
            <thead className="table-light">
                <tr>
                    <th>#</th>
                    <th>Usuário</th>
                    <th>Curso</th>
                    <th>Nota</th>
                    <th>Comentário</th>
                    <th>Data</th>
                    <th>Ações</th>
                </tr>
            </thead>
            <tbody>
                {avaliacoes.map((a, i) => (
                    <tr key={a.id}>
                        <td>{i + 1}</td>
                        <td>{nomeUsuario(a.idUsuario)}</td>
                        <td>{nomeCurso(a.idCurso)}</td>
                        <td><span className="d-flex gap-1">{estrelas(a.nota)}</span></td>
                        <td><small>{a.comentario || <span className="text-muted">—</span>}</small></td>
                        <td>{a.dataAvaliacao}</td>
                        <td>
                            <div className="d-flex gap-1">
                                <button className="btn btn-warning btn-sm" onClick={() => onEdit(a)} disabled={desabilitado}>
                                    <i className="bi bi-pencil-fill"></i>
                                </button>
                                <button className="btn btn-danger btn-sm" onClick={() => onDelete(a.id || '')} disabled={desabilitado}>
                                    <i className="bi bi-trash-fill"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                ))}
                {avaliacoes.length === 0 && (
                    <tr><td colSpan={7} className="text-center text-muted">Nenhuma avaliação registrada.</td></tr>
                )}
            </tbody>
        </table>
    );
};
