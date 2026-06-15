import { z } from 'zod';

export interface IProgressoAula {
    id?: string;
    idUsuario: string;
    idAula: string;
    dataConclusao: string;
    status: 'Concluído' | 'Em andamento';
}

export const progressoAulaSchema = z.object({
    id: z.string().optional(),
    idUsuario: z.string().min(1, 'Selecione um usuário'),
    idAula: z.string().min(1, 'Selecione uma aula'),
    dataConclusao: z.string().min(1, 'A data de conclusão é obrigatória'),
    status: z.enum(['Concluído', 'Em andamento']),
});
