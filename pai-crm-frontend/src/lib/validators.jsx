export const validateRequired = (value) => {
  return value && String(value).trim() !== '';
};

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  const phoneRegex = /^05\d{8}$/;
  return phoneRegex.test(phone.replace(/[-\s]/g, ''));
};

export const validateIsraeliId = (id) => {
  if (!id || id.length !== 9) return false;
  return /^\d{9}$/.test(id);
};