import { createAction, props } from '@ngrx/store';
import { Account } from '../accounts';

export const loadAccounts = createAction('[Accounts] Load Accounts');
export const loadAccountsSuccess = createAction(
  '[Accounts] Load Accounts Success',
  props<{ accounts: Account[] }>(),
);
export const loadAccountsFailure = createAction(
  '[Accounts] Load Accounts Failure',
  props<{ error: string }>(),
);

export const addAccount = createAction('[Accounts] Add Account', props<{ account: Account }>());
export const addAccountSuccess = createAction('[Accounts] Add Account Success');
export const addAccountFailure = createAction(
  '[Accounts] Add Account Failure',
  props<{ error: string }>(),
);

export const AccountsActions = {
  loadAccounts,
  loadAccountsSuccess,
  loadAccountsFailure,
  addAccount,
  addAccountSuccess,
  addAccountFailure,
};
