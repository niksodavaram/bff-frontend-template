// src/service/cashError/__tests__/createCashError.service.test.ts
import { jest, describe, beforeEach, afterEach, it, expect } from '@jest/globals';
import { createCashErrorService, resetCreateCashErrors } from '../createCashError.service.ts';

describe('createCashErrorService', () => {
  beforeEach(() => {
    // Reset the cashErrors array before each test
    resetCreateCashErrors();
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-01-01'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('should create a new cash error with correct properties', () => {
    const message = 'Test error message';
    const result = createCashErrorService(message);

    expect(result).toEqual({
      id: '1',
      message: 'Test error message',
      createdAt: '2025-01-01T00:00:00.000Z'
    });
  });

  it('should increment id for subsequent errors', () => {
    const firstError = createCashErrorService('First error');
    const secondError = createCashErrorService('Second error');

    expect(firstError.id).toBe('1');
    expect(secondError.id).toBe('2');
  });

  it('should handle empty error messages', () => {
    const result = createCashErrorService('');
    expect(result).toEqual({
      id: '1',
      message: '',
      createdAt: '2025-01-01T00:00:00.000Z',
    });
  });
});