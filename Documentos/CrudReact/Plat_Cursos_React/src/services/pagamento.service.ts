import { ApiService } from './api.service';
import type { IPagamento } from '../models/pagamento.model';

export const pagamentosService = new ApiService<IPagamento>('pagamentos');
