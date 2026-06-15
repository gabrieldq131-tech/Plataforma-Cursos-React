import { ApiService } from './api.service';
import type { ICategoria } from '../models/categoria.model';

export const categoriasService = new ApiService<ICategoria>('categorias');
