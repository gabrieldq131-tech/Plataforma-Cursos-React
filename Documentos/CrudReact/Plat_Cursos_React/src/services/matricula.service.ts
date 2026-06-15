import { ApiService } from './api.service';
import type { IMatricula } from '../models/matricula.model';

export const matriculasService = new ApiService<IMatricula>('matriculas');
