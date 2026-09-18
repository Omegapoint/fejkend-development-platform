import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { Action } from '@ngrx/store';
import { firstValueFrom, Observable, of } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Account } from '../accounts';
import { AccountsActions } from './accounts.actions';
import { AccountsEffects } from './accounts.effects';

describe('AccountsEffects', () => {
  let effects: AccountsEffects;
  let actions$: Observable<Action>;

  const mockAccounts: Account[] = [
    {
      'account-number': '1234-5678',
      balance: 1000,
      'custom-name': 'Checking',
    },
  ];

  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());

    TestBed.configureTestingModule({
      providers: [AccountsEffects, provideMockActions(() => actions$)],
    });

    effects = TestBed.inject(AccountsEffects);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('loadAccounts$', () => {
    it('should emit loadAccountsSuccess when fetchAccounts succeeds', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
        json: vi.fn().mockResolvedValue(mockAccounts),
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      actions$ = of(AccountsActions.loadAccounts());

      const result = await firstValueFrom(effects.loadAccounts$);

      expect(fetch).toHaveBeenCalledWith('http://localhost:8080/exp-api/accounts');
      expect(result).toEqual(AccountsActions.loadAccountsSuccess({ accounts: mockAccounts }));
    });

    it('should emit loadAccountsFailure when fetch response is not ok', async () => {
      const mockResponse = {
        ok: false,
        status: 500,
        statusText: 'Internal Server Error',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      actions$ = of(AccountsActions.loadAccounts());

      const result = await firstValueFrom(effects.loadAccounts$);

      expect(result).toEqual(
        AccountsActions.loadAccountsFailure({
          error: 'Failed to fetch accounts: 500 Internal Server Error',
        }),
      );
    });

    it('should emit loadAccountsFailure when network request fails', async () => {
      vi.mocked(fetch).mockRejectedValue(new Error('Network error'));

      actions$ = of(AccountsActions.loadAccounts());

      const result = await firstValueFrom(effects.loadAccounts$);

      expect(result).toEqual(
        AccountsActions.loadAccountsFailure({
          error: 'Network error',
        }),
      );
    });
  });

  describe('addAccount$', () => {
    const newAccount: Account = {
      'account-number': '9999-8888',
      balance: 200,
      'custom-name': 'Savings',
    };

    it('should emit addAccountSuccess when addAccount succeeds', async () => {
      const mockResponse = {
        ok: true,
        status: 200,
        statusText: 'OK',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      actions$ = of(AccountsActions.addAccount({ account: newAccount }));

      const result = await firstValueFrom(effects.addAccount$);

      const expectedParams = new URLSearchParams({
        'Account number': '9999-8888',
        Balance: '200',
        'Custom name': 'Savings',
      });
      expect(fetch).toHaveBeenCalledWith(
        `http://localhost:8080/exp-api/add_account?${expectedParams.toString()}`,
        { method: 'POST' },
      );
      expect(result).toEqual(AccountsActions.addAccountSuccess());
    });

    it('should emit addAccountFailure when addAccount response is not ok', async () => {
      const mockResponse = {
        ok: false,
        status: 400,
        statusText: 'Bad Request',
      };
      vi.mocked(fetch).mockResolvedValue(mockResponse as unknown as Response);

      actions$ = of(AccountsActions.addAccount({ account: newAccount }));

      const result = await firstValueFrom(effects.addAccount$);

      expect(result).toEqual(
        AccountsActions.addAccountFailure({
          error: 'Failed to add account: 400 Bad Request',
        }),
      );
    });

    it('should emit addAccountFailure when addAccount network request fails', async () => {
      vi.mocked(fetch).mockRejectedValue(new Error('Network connection failed'));

      actions$ = of(AccountsActions.addAccount({ account: newAccount }));

      const result = await firstValueFrom(effects.addAccount$);

      expect(result).toEqual(
        AccountsActions.addAccountFailure({
          error: 'Network connection failed',
        }),
      );
    });
  });
});
