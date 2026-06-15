import { ApiService } from './api.service';
import type { ITrilha } from '../models/trilha.model';

export const trilhasService = new ApiService<ITrilha>('trilhas');
