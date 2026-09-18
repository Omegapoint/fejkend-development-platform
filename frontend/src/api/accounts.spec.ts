import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Account, addAccount, fetchAccounts } from './accounts';

describe('accounts API', () => {
  const mockAccounts: Account[] = [
    {
      'account-number': '1234-5678',
      balance: 1500,
      'custom-name': 'Savings Account',
    },
    {
      'account-number': '8765-4321',
      balance: 250.5,
      'custom-name': 'Checking Account',
    },
  ];

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('fetchAccounts', () => {
    it('should fetch accounts successfully and return parsed JSON', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
        json: vi.fn().mockResolvedValue(mockAccounts),
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      const result = await fetchAccounts();

      expect(fetch).toHaveBeenCalledWith('http://localhost:8080/exp-api/accounts');
      expect(result).toEqual(mockAccounts);
    });

    it('should throw an error when the response is not ok', async () => {
      const mockResponse = {
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      await expect(fetchAccounts()).rejects.toThrow(
        'Failed to fetch accounts: 500 Internal Server Error',
      );
      expect(fetch).toHaveBeenCalledWith('http://localhost:8080/exp-api/accounts');
    });

    it('should throw an error on 404 Not Found', async () => {
      const mockResponse = {
        ok: false,
        status: 404,
        statusText: 'Not Found',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      await expect(fetchAccounts()).rejects.toThrow('Failed to fetch accounts: 404 Not Found');
    });
  });

  describe('addAccount', () => {
    it('should send a POST request with correct URL query parameters', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      const accountToAdd: Account = {
        'account-number': '9999-0000',
        balance: 5000,
        'custom-name': 'Investment Account',
      };

      await addAccount(accountToAdd);

      const expectedParams = new URLSearchParams({
        'Account number': '9999-0000',
        Balance: '5000',
        'Custom name': 'Investment Account',
      });

      expect(fetch).toHaveBeenCalledWith(
        `http://localhost:8080/exp-api/add_account?${expectedParams.toString()}`,
        { method: 'POST' },
      );
    });

    it('should throw an error when addAccount response is not ok', async () => {
      const mockResponse = {
        ok: false,
        status: 400,
        statusText: 'Bad Request',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      const accountToAdd: Account = {
        'account-number': '1111-2222',
        balance: 100,
        'custom-name': 'Test Account',
      };

      await expect(addAccount(accountToAdd)).rejects.toThrow(
        'Failed to add account: 400 Bad Request',
      );
    });
  });
});
