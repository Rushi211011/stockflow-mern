import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api/items',
});

export const getItems = (params) => API.get('/', { params });
export const createItem = (data) => API.post('/', data);
export const updateItem = (id, data) => API.put(`/${id}`, data);
export const adjustStock = (id, payload) => API.patch(`/${id}/adjust`, payload);
export const deleteItem = (id) => API.delete(`/${id}`);