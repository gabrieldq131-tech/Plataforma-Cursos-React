import { ApiService } from './api.service';
import type { ICurso } from '../models/curso.model';

export const cursosService = new ApiService<ICurso>('cursos');
