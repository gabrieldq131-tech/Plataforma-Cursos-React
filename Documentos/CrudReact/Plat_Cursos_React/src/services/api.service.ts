const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export class ApiService<T extends { id?: string }> {
    private url: string;

    constructor(collection: string) {
        this.url = `${BASE_URL}/${collection}`;
    }

    private async request<R>(endpoint: string, options: RequestInit = {}): Promise<R> {
        const response = await fetch(`${this.url}${endpoint}`, {
            ...options,
            headers: { 'Content-Type': 'application/json', ...options.headers },
        });
        if (!response.ok) throw new Error(`Erro API (${response.status})`);
        if (response.status === 204) return {} as R;
        return response.json();
    }

    async findAll(): Promise<T[]> {
        return this.request<T[]>('');
    }

    async create(data: Omit<T, 'id'>): Promise<T> {
        return this.request<T>('', { method: 'POST', body: JSON.stringify(data) });
    }

    async update(id: string, data: Partial<T>): Promise<T> {
        const { id: _id, ...rest } = data as Record<string, unknown>;
        return this.request<T>(`/${id}`, { method: 'PUT', body: JSON.stringify(rest) });
    }

    async delete(id: string): Promise<void> {
        await this.request<void>(`/${id}`, { method: 'DELETE' });
    }
}
