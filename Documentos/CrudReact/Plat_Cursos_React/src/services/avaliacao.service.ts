import { ApiService } from './api.service';
import type { IAvaliacao } from '../models/avaliacao.model';

export const avaliacoesService = new ApiService<IAvaliacao>('avaliacoes');
