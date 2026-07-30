import api from './api.js';

export const getMessagesRequest = (userId) => api.get(`/messages/${userId}`);
export const sendMessageRequest = (recipientId, content) =>
  api.post('/messages', { recipientId, content });
