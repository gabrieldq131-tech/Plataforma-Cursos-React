import { ApiService } from './api.service';
import type { IUsuario } from '../models/usuario.model';

export const usuariosService = new ApiService<IUsuario>('usuarios');
