import { ApiService } from './api.service';
import type { IAssinatura } from '../models/assinatura.model';

export const assinaturasService = new ApiService<IAssinatura>('assinaturas');
