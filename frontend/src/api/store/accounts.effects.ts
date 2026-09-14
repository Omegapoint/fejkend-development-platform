import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import { catchError, from, map, of, switchMap } from 'rxjs';
import { fetchAccounts } from '../accounts';
import { AccountsActions } from './accounts.actions';

@Injectable()
export class AccountsEffects {
  private actions$ = inject(Actions);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ROOT_EFFECTS_INIT),
      map(() => AccountsActions.loadAccounts()),
    ),
  );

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
}
