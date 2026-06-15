import { z } from 'zod';

export interface IModulo {
    id?: string;
    idCurso: string;
    titulo: string;
    ordem: number;
}

export const moduloSchema = z.object({
    id: z.string().optional(),
    idCurso: z.string().min(1, 'Selecione um curso'),
    titulo: z.string().min(1, 'O título é obrigatório'),
    ordem: z.coerce.number().min(1, 'A ordem deve ser maior que 0'),
});
