package com.backendspring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.mockito.Mockito.doNothing;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import com.API.AccountController;
import com.API.model.AccountDto;
import com.API.model.ErrorResponse;
import com.APP.AccountExamples;
import com.APP.AccountService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

public class AccountControllerTest {

    @Test
    void shouldReturnAccountsWhenServiceReturnsList() throws Exception {
        AccountService accountService = mock(AccountService.class);
        AccountController controller = new AccountController(accountService);
        when(accountService.getAccounts()).thenReturn(List.of(AccountExamples.oneServiceAccount()));

        ResponseEntity<?> response = controller.getAccounts();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        List<?> accounts = assertInstanceOf(List.class, response.getBody());
        AccountDto account = assertInstanceOf(AccountDto.class, accounts.get(0));
        assertEquals(AccountExamples.oneApiAccount().accountNumber(), account.accountNumber());
        assertEquals(AccountExamples.oneApiAccount().balance(), account.balance());
    }

    @Test
    void shouldReturn500WhenServiceThrows() throws Exception {
        AccountService accountService = mock(AccountService.class);
        AccountController controller = new AccountController(accountService);
        when(accountService.getAccounts()).thenThrow(new RuntimeException("boom"));

        ResponseEntity<?> response = controller.getAccounts();

        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.getStatusCode());
        assertEquals("error", ((ErrorResponse) response.getBody()).status());
        assertEquals("Something went wrong", ((ErrorResponse) response.getBody()).message());
    }

    @Test
    void shouldSucceedWhenAddAccount() throws Exception {
        AccountService accountService = mock(AccountService.class);
        AccountController controller = new AccountController(accountService);
        AccountDto accountDto = AccountExamples.oneApiAccount();
        doNothing().when(accountService).addAccount(accountDto.toAccount());

        ResponseEntity<?> response =
                controller.addAccount(
                        accountDto.accountNumber(), accountDto.balance(), accountDto.customName());

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals(null, response.getBody());
    }
}
