import { z } from 'zod';

export interface IAula {
    id?: string;
    idModulo: string;
    titulo: string;
    tipoConteudo: 'Video' | 'Texto' | 'Quiz';
    urlConteudo: string;
    duracaoMinutos: number;
    ordem: number;
}

export const aulaSchema = z.object({
    id: z.string().optional(),
    idModulo: z.string().min(1, 'Selecione um módulo'),
    titulo: z.string().min(1, 'O título é obrigatório'),
    tipoConteudo: z.enum(['Video', 'Texto', 'Quiz']),
    urlConteudo: z.string().min(1, 'A URL do conteúdo é obrigatória'),
    duracaoMinutos: z.coerce.number().min(1, 'A duração deve ser maior que 0'),
    ordem: z.coerce.number().min(1, 'A ordem deve ser maior que 0'),
});
