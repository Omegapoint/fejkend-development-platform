import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, from, map, of, switchMap } from 'rxjs';
import { addAccount, fetchAccounts } from '../accounts';
import { AccountsActions } from './accounts.actions';

@Injectable()
export class AccountsEffects {
  private actions$ = inject(Actions);

  loadAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.loadAccounts),
      switchMap(() =>
        from(fetchAccounts()).pipe(
          map((accounts) => AccountsActions.loadAccountsSuccess({ accounts })),
          catchError((error: Error) =>
            of(AccountsActions.loadAccountsFailure({ error: error.message })),
          ),
        ),
      ),
    ),
  );

  addAccount$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AccountsActions.addAccount),
      switchMap(({ account }) =>
        from(addAccount(account)).pipe(
          map(() => AccountsActions.addAccountSuccess()),
          catchError((error: Error) =>
            of(AccountsActions.addAccountFailure({ error: error.message })),
          ),
        ),
      ),
    ),
  );
}
