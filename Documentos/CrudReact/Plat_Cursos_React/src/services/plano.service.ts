import { ApiService } from './api.service';
import type { IPlano } from '../models/plano.model';

export const planosService = new ApiService<IPlano>('planos');
