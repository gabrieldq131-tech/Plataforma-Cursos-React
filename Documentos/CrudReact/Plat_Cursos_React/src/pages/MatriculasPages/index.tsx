import { useEffect, useState } from "react";
import type { IMatricula } from "../../models/matricula.model";
import { matriculaSchema } from "../../models/matricula.model";
import { matriculasService } from "../../services/matricula.service";
import { usuariosService } from "../../services/usuario.service";
import { cursosService } from "../../services/curso.service";
import type { IUsuario } from "../../models/usuario.model";
import type { ICurso } from "../../models/curso.model";
import { MatriculaForm } from "./MatriculaForm";
import { MatriculaTable } from "./MatriculaTable";

export const MatriculasPages = () => {
    const [matricula, setMatricula] = useState<IMatricula | null>(null);
    const [lista, setLista] = useState<IMatricula[]>([]);
    const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
    const [cursos, setCursos] = useState<ICurso[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        matriculasService.findAll().then(setLista).catch(console.error);
        usuariosService.findAll().then(setUsuarios).catch(console.error);
        cursosService.findAll().then(setCursos).catch(console.error);
    }, []);

    const limpar = () => { setMatricula(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: IMatricula): IMatricula | null => {
        setErrors({});
        const result = matriculaSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: IMatricula) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await matriculasService.update(validado.id, validado);
                setLista(prev => prev.map(m => m.id === validado.id ? atualizado : m));
            } else {
                const novo = await matriculasService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await matriculasService.delete(id);
            setLista(prev => prev.filter(m => m.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Matrículas</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <MatriculaForm
                        key={matricula ? matricula.id : `new-${keyReiniciar}`}
                        matricula={matricula}
                        usuarios={usuarios}
                        cursos={cursos}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <MatriculaTable
                        matriculas={lista}
                        usuarios={usuarios}
                        cursos={cursos}
                        onEdit={m => { setMatricula(m); setErrors({}); }}
                        onDelete={handleDelete}
                        matriculaEmEdicao={matricula}
                    />
                </div>
            </div>
        </div>
    );
};
