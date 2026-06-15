import { useEffect, useState } from "react";
import type { ICertificado } from "../../models/certificado.model";
import { certificadoSchema } from "../../models/certificado.model";
import { certificadosService } from "../../services/certificado.service";
import { usuariosService } from "../../services/usuario.service";
import { cursosService } from "../../services/curso.service";
import { trilhasService } from "../../services/trilha.service";
import type { IUsuario } from "../../models/usuario.model";
import type { ICurso } from "../../models/curso.model";
import type { ITrilha } from "../../models/trilha.model";
import { CertificadoForm } from "./CertificadoForm";
import { CertificadoTable } from "./CertificadoTable";

export const CertificadosPages = () => {
    const [certificado, setCertificado] = useState<ICertificado | null>(null);
    const [lista, setLista] = useState<ICertificado[]>([]);
    const [usuarios, setUsuarios] = useState<IUsuario[]>([]);
    const [cursos, setCursos] = useState<ICurso[]>([]);
    const [trilhas, setTrilhas] = useState<ITrilha[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [keyReiniciar, setKeyReiniciar] = useState(0);

    useEffect(() => {
        certificadosService.findAll().then(setLista).catch(console.error);
        usuariosService.findAll().then(setUsuarios).catch(console.error);
        cursosService.findAll().then(setCursos).catch(console.error);
        trilhasService.findAll().then(setTrilhas).catch(console.error);
    }, []);

    const limpar = () => { setCertificado(null); setErrors({}); setKeyReiniciar(prev => prev + 1); };

    const validar = (dados: ICertificado): ICertificado | null => {
        setErrors({});
        const result = certificadoSchema.safeParse(dados);
        if (!result.success) {
            const erros: Record<string, string> = {};
            result.error.issues.forEach(err => { if (err.path[0]) erros[err.path[0] as string] = err.message; });
            setErrors(erros);
            return null;
        }
        return result.data;
    };

    const handleSave = async (dados: ICertificado) => {
        const validado = validar(dados);
        if (!validado) return;
        try {
            if (validado.id) {
                const atualizado = await certificadosService.update(validado.id, validado);
                setLista(prev => prev.map(c => c.id === validado.id ? atualizado : c));
            } else {
                const novo = await certificadosService.create(validado);
                setLista(prev => [...prev, novo]);
            }
            limpar();
        } catch (error) { console.error(error); }
    };

    const handleDelete = async (id: string) => {
        try {
            await certificadosService.delete(id);
            setLista(prev => prev.filter(c => c.id !== id));
        } catch (error) { console.error(error); }
    };

    return (
        <div className="container mt-4">
            <h4 className="mb-4 pb-2 border-bottom">Certificados</h4>
            <div className="row">
                <div className="col-12 col-md-4">
                    <CertificadoForm
                        key={certificado ? certificado.id : `new-${keyReiniciar}`}
                        certificado={certificado}
                        usuarios={usuarios}
                        cursos={cursos}
                        trilhas={trilhas}
                        onSave={handleSave}
                        onCancel={limpar}
                        errors={errors}
                    />
                </div>
                <div className="col-12 col-md-8 mt-3 mt-md-0">
                    <CertificadoTable
                        certificados={lista}
                        usuarios={usuarios}
                        cursos={cursos}
                        trilhas={trilhas}
                        onEdit={c => { setCertificado(c); setErrors({}); }}
                        onDelete={handleDelete}
                        certEmEdicao={certificado}
                    />
                </div>
            </div>
        </div>
    );
};
