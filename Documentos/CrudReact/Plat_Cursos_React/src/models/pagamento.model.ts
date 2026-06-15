import { z } from 'zod';

export interface IPagamento {
    id?: string;
    idAssinatura: string;
    valorPago: number;
    dataPagamento: string;
    metodoPagamento: string;
    idTransacaoGateway: string;
    dataFim: string;
}

export const pagamentoSchema = z.object({
    id: z.string().optional(),
    idAssinatura: z.string().min(1, 'Selecione uma assinatura'),
    valorPago: z.coerce.number().min(0, 'O valor deve ser positivo'),
    dataPagamento: z.string().min(1, 'A data de pagamento é obrigatória'),
    metodoPagamento: z.string().min(1, 'O método de pagamento é obrigatório'),
    idTransacaoGateway: z.string().min(1, 'O ID da transação é obrigatório'),
    dataFim: z.string().min(1, 'A data de fim é obrigatória'),
});
