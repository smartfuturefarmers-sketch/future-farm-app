import client from './client';

export async function getMyProfile() {
  const { data } = await client.get('/profile');
  return data;
}

export async function getFarmer(id) {
  const { data } = await client.get(`/farmer/${id}`);
  return data;
}

/** payload: { name, phone, province, bio, whatsapp, avatarUri } */
export async function updateProfile(payload) {
  const form = new FormData();
  form.append('_method', 'PATCH');
  form.append('name', payload.name);
  form.append('phone', payload.phone);
  form.append('province', payload.province);
  if (payload.bio) form.append('bio', payload.bio);
  if (payload.whatsapp) form.append('whatsapp', payload.whatsapp);
  if (payload.avatarUri) {
    const filename = payload.avatarUri.split('/').pop();
    const match = /\.(\w+)$/.exec(filename || '');
    const type = match ? `image/${match[1]}` : 'image/jpeg';
    form.append('avatar', { uri: payload.avatarUri, name: filename || 'avatar.jpg', type });
  }

  const { data } = await client.post('/profile', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return data;
}
