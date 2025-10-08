import { Validator } from '../src/validator.js';

const validator = new Validator();

describe('validateUsername', () => {
  test('should return true for valid usernames', () => {
  expect(validator.validateUsername('User-Name')).toBe(true);
  expect(validator.validateUsername('a1b2c3d')).toBe(true); // заканчивается на букву
  expect(validator.validateUsername('a')).toBe(true);
  expect(validator.validateUsername('user_12a')).toBe(true); // ← исправлено
});

  test('should return false for invalid characters', () => {
    expect(validator.validateUsername('user@name')).toBe(false);
    expect(validator.validateUsername('user.name')).toBe(false);
    expect(validator.validateUsername('user name')).toBe(false);
  });

  test('should return false if starts or ends with digit, underscore or dash', () => {
    expect(validator.validateUsername('1user')).toBe(false);
    expect(validator.validateUsername('_user')).toBe(false);
    expect(validator.validateUsername('-user')).toBe(false);
    expect(validator.validateUsername('user1')).toBe(false);
    expect(validator.validateUsername('user_')).toBe(false);
    expect(validator.validateUsername('user-')).toBe(false);
  });

  test('should return false if has 4 or more digits in a row', () => {
    expect(validator.validateUsername('user1234')).toBe(false);
    expect(validator.validateUsername('a1234b')).toBe(false);
  });

  test('should return false for empty string', () => {
    expect(validator.validateUsername('')).toBe(false);
  });
});