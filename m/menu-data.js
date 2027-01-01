/* صفحة المنيو العامة (m/?slug=) — الفولباك فاضي، والبيانات بتتحمّل من السيرفر بالسلاج */
const RESTAURANT = {
  slug: '', name: '', tagline: '', about: '', logo: '', logoMark: '', cover: '',
  address: '', hours: '', api: 'https://nd-menu-api.wageb-eg.workers.dev',
  whatsapp: '', phone: '', currency: 'ج.م', theme: { accent: '#d9b46a' },
  deliveryFee: 0, minOrder: 0, prepTime: 30, zones: [],
  payment: { cashOnDelivery: true, onlineUrl: '' }, payments: [],
  categories: [], items: [], tablesClosed: [], updatedAt: 0
};
window.RESTAURANT = RESTAURANT;
