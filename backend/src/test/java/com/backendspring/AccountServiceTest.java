package com.backendspring;

import com.APP.AccountExamples;
import com.APP.AccountService;
import com.APP.Account;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

public class AccountServiceTest {

  @Test
  void getAccountsShouldReturnAccountsForSuccessOutcome() throws InterruptedException {
    Random random = mock(Random.class);
    when(random.nextInt(4)).thenReturn(0);

    AccountService service = new AccountService(random);

    List<Account> accounts = service.getAccounts();

    assertNotNull(accounts);
    assertFalse(accounts.isEmpty());
    assertEquals(AccountExamples.oneServiceAccount().accountNumber(), accounts.get(0).accountNumber());
  }

  @Test
  void getAccountsShouldThrowForFailureOutcome() throws Exception {
    Random random = mock(Random.class);
    when(random.nextInt(4)).thenReturn(3);

    AccountService service = new AccountService(random);

    assertThrows(IllegalStateException.class, service::getAccounts);
  }

  @Test
  void addAccountShouldReturnSuccessOutcome() throws InterruptedException {
    Random random = mock(Random.class);
    when(random.nextInt(2)).thenReturn(0);

    AccountService service = new AccountService(random);

    Account account = AccountExamples.oneServiceAccount();
    service.addAccount(account);

    assertTrue(true);
  }

  @Test
  void addAccountShouldThrowForFailureOutcome() throws InterruptedException {
    Random random = mock(Random.class);
    when(random.nextInt(5)).thenReturn(4);

    AccountService service = new AccountService(random);

    Account account = AccountExamples.oneServiceAccount();

    assertThrows(IllegalStateException.class, () -> service.addAccount(account));
  }
}
