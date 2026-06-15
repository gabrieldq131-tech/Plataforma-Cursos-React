import { z } from 'zod';

export interface IAvaliacao {
    id?: string;
    idUsuario: string;
    idCurso: string;
    nota: number;
    comentario?: string;
    dataAvaliacao: string;
}

export const avaliacaoSchema = z.object({
    id: z.string().optional(),
    idUsuario: z.string().min(1, 'Selecione um usuário'),
    idCurso: z.string().min(1, 'Selecione um curso'),
    nota: z.coerce.number().min(1, 'Nota mínima é 1').max(5, 'Nota máxima é 5'),
    comentario: z.string().optional(),
    dataAvaliacao: z.string().min(1, 'A data é obrigatória'),
});
