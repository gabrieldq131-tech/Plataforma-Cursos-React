import { ApiService } from './api.service';
import type { ICertificado } from '../models/certificado.model';

export const certificadosService = new ApiService<ICertificado>('certificados');
