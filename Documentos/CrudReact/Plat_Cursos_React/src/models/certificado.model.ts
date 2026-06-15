import { z } from 'zod';

export interface ICertificado {
    id?: string;
    idUsuario: string;
    idCurso: string;
    idTrilha?: string;
    codigoVerificacao: string;
    dataEmissao: string;
}

export const certificadoSchema = z.object({
    id: z.string().optional(),
    idUsuario: z.string().min(1, 'Selecione um usuário'),
    idCurso: z.string().min(1, 'Selecione um curso'),
    idTrilha: z.string().optional(),
    codigoVerificacao: z.string().min(1, 'O código de verificação é obrigatório'),
    dataEmissao: z.string().min(1, 'A data de emissão é obrigatória'),
});
