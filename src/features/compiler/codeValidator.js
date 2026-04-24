export const codeValidator = (code) => {
  if (!code.includes('int main')) return 'ต้องมีฟังก์ชัน int main()';
  return null;
};
