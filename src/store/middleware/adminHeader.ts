
export const prepareAuthHeadersAdmin = (headers: any) => {
  const token = localStorage.getItem('AdminToken');
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  return headers;
};