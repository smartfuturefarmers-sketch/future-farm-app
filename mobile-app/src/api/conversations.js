import client from './client';

export async function getInbox() {
  const { data } = await client.get('/conversations');
  return data;
}

export async function startConversation(listingId) {
  const { data } = await client.post(`/conversations/start/${listingId}`);
  return data;
}

export async function getConversation(id) {
  const { data } = await client.get(`/conversations/${id}`);
  return data;
}

export async function sendMessage(id, body) {
  const { data } = await client.post(`/conversations/${id}/send`, { body });
  return data;
}

export async function pollConversation(id, sinceId = 0) {
  const { data } = await client.get(`/conversations/${id}/poll`, { params: { since: sinceId } });
  return data;
}

export async function getUnreadCount() {
  const { data } = await client.get('/unread-count');
  return data.count;
}
