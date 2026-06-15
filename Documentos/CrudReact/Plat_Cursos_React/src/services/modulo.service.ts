import { ApiService } from './api.service';
import type { IModulo } from '../models/modulo.model';

export const modulosService = new ApiService<IModulo>('modulos');
