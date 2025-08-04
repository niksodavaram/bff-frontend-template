import { jest, describe, beforeEach, it, expect } from '@jest/globals';

// Mock the service
jest.mock('../../../../service/cashError/createCashError.service.ts');

describe('createCashErrorResolver', () => {
  let createCashErrorService: jest.Mock;
  let createCashErrorResolver: any;

  beforeEach(async () => {
    // 2. Dynamically import the service and resolver after jest.mock
    // This ensures the imported function is the mock, not the real one
    const serviceModule = await import('../../../../service/cashError/createCashError.service.ts');
    createCashErrorService = serviceModule.createCashErrorService as jest.Mock;

    const resolverModule = await import('../createCashError.resolver.ts');
    createCashErrorResolver = resolverModule.createCashErrorResolver;

    jest.clearAllMocks();
  });

  it('should call createCashErrorService with correct message', async () => {
    const mockCashError = {
      id: '1',
      message: 'Test message',
      createdAt: '2025-01-01T00:00:00.000Z'
    };

    // Should now be a mock function!
    createCashErrorService.mockReturnValue(mockCashError);

    const result = await createCashErrorResolver.Mutation.createCashError(
      null,
      { message: 'Test message' }
    );

    expect(createCashErrorService).toHaveBeenCalledWith('Test message');
    expect(result).toEqual(mockCashError);
  });
});