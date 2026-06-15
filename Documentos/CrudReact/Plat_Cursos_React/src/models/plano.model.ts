import { z } from 'zod';

export interface IPlano {
    id?: string;
    nome: string;
    descricao: string;
    preco: number;
    duracaoMeses: number;
}

export const planoSchema = z.object({
    id: z.string().optional(),
    nome: z.string().min(1, 'O nome é obrigatório'),
    descricao: z.string().min(1, 'A descrição é obrigatória'),
    preco: z.coerce.number().min(0, 'O preço deve ser positivo'),
    duracaoMeses: z.coerce.number().min(1, 'A duração deve ser maior que 0'),
});
