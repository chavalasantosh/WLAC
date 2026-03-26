import client from './client';

export const scriptsApi = {
  list: (params?: Record<string, unknown>) => client.get('/scripts', { params }),
  get: (code: string) => client.get(`/scripts/${code}`),
  getLanguages: (code: string) => client.get(`/scripts/${code}/languages`),
};

export const languagesApi = {
  list: (params?: Record<string, unknown>) => client.get('/languages', { params }),
  get: (code: string) => client.get(`/languages/${code}`),
};

export const searchApi = {
  search: (q: string, params?: Record<string, unknown>) =>
    client.get('/search', { params: { q, ...params } }),
};

export const statsApi = {
  get: () => client.get('/stats'),
};

export const exportApi = {
  getStats: () => client.get('/export/stats'),
  download: (format: string, include?: string) =>
    client.get(`/export/${format}`, { params: { include }, responseType: 'blob' as never }),
};
