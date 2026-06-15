import { z } from 'zod';

export interface ITrilha {
    id?: string;
    titulo: string;
    descricao: string;
    idCategoria: string;
}

export const trilhaSchema = z.object({
    id: z.string().optional(),
    titulo: z.string().min(1, 'O título é obrigatório').min(3, 'Mínimo 3 caracteres'),
    descricao: z.string().min(1, 'A descrição é obrigatória'),
    idCategoria: z.string().min(1, 'Selecione uma categoria'),
});
