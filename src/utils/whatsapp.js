export const getWhatsAppLink = (number, message) => {
  const clean = String(number || '').replace(/[^\d]/g, '');
  return `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;
};
