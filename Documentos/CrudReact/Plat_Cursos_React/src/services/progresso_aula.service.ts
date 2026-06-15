import { ApiService } from './api.service';
import type { IProgressoAula } from '../models/progresso_aula.model';

export const progressoAulasService = new ApiService<IProgressoAula>('progresso_aulas');
