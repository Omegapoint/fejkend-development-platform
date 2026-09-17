package com.backendspring;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.APP.Account;
import com.APP.AccountExamples;
import com.APP.AccountService;
import java.util.List;
import java.util.Random;
import org.junit.jupiter.api.Test;

public class AccountServiceTest {

    @Test
    void getAccountsShouldReturnAccountsForSuccessOutcome() throws InterruptedException {
        Random random = mock(Random.class);
        when(random.nextInt(100)).thenReturn(0);

        AccountService service = new AccountService(random);

        List<Account> accounts = service.getAccounts();

        assertNotNull(accounts);
        assertEquals(AccountExamples.twoServiceAccounts().size(), accounts.size());
        assertEquals(
                AccountExamples.twoServiceAccounts().get(0).accountNumber(),
                accounts.get(0).accountNumber());
    }

    @Test
    void getAccountsShouldThrowForFailureOutcome() throws Exception {
        Random random = mock(Random.class);
        when(random.nextInt(100)).thenReturn(90);

        AccountService service = new AccountService(random);

        assertThrows(IllegalStateException.class, service::getAccounts);
    }

    @Test
    void addAccountShouldReturnSuccessOutcome() throws InterruptedException {
        Random random = mock(Random.class);
        when(random.nextInt(2)).thenReturn(0);

        AccountService service = new AccountService(random);

        Account account = AccountExamples.oneServiceAccount();
        assertDoesNotThrow(() -> service.addAccount(account));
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
