import { ApiService } from './api.service';
import type { IAula } from '../models/aula.model';

export const aulasService = new ApiService<IAula>('aulas');
