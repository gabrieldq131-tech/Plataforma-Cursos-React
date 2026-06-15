import { z } from 'zod';

export interface ICurso {
    id?: string;
    titulo: string;
    descricao: string;
    idInstrutor: string;
    idCategoria: string;
    nivel: 'Iniciante' | 'Intermediário' | 'Avançado';
    dataPublicacao: string;
    totalAulas: number;
    totalHoras: number;
}

export const cursoSchema = z.object({
    id: z.string().optional(),
    titulo: z.string().min(1, 'O título é obrigatório'),
    descricao: z.string().min(1, 'A descrição é obrigatória'),
    idInstrutor: z.string().min(1, 'Selecione um instrutor'),
    idCategoria: z.string().min(1, 'Selecione uma categoria'),
    nivel: z.enum(['Iniciante', 'Intermediário', 'Avançado']),
    dataPublicacao: z.string().min(1, 'A data de publicação é obrigatória'),
    totalAulas: z.coerce.number().min(0, 'Valor inválido'),
    totalHoras: z.coerce.number().min(0, 'Valor inválido'),
});
