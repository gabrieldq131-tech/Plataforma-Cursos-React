import { z } from 'zod';

export interface IAssinatura {
    id?: string;
    idUsuario: string;
    idPlano: string;
    dataInicio: string;
    dataFim: string;
}

export const assinaturaSchema = z.object({
    id: z.string().optional(),
    idUsuario: z.string().min(1, 'Selecione um usuário'),
    idPlano: z.string().min(1, 'Selecione um plano'),
    dataInicio: z.string().min(1, 'A data de início é obrigatória'),
    dataFim: z.string().min(1, 'A data de fim é obrigatória'),
});
