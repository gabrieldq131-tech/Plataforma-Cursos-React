import { z } from 'zod';

export interface IMatricula {
    id?: string;
    idUsuario: string;
    idCurso: string;
    dataMatricula: string;
    dataConclusao?: string;
}

export const matriculaSchema = z.object({
    id: z.string().optional(),
    idUsuario: z.string().min(1, 'Selecione um usuário'),
    idCurso: z.string().min(1, 'Selecione um curso'),
    dataMatricula: z.string().min(1, 'A data de matrícula é obrigatória'),
    dataConclusao: z.string().optional(),
});
