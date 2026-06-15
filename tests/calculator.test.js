const { sum, sub, divide } = require('../src/calculator');

describe('Calculator', () => {
  test('Deve somar 2 numeros', () => {
    expect(sum(2, 3)).toBe(5);
  });

  test('Deve subtrair 2 numeros', () => {
    expect(sub(3, 2)).toBe(1);
  });

  test('Deve retornar erro se dividir numero por zero', () => {
    expect(() => divide(10, 0))
      .toThrow('Divisão por zero.');
  });

  test('Deve dividir numeros', () => {
    expect(divide(10, 2)).toBe(5);
  });
});