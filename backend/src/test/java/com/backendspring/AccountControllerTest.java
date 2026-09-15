package com.backendspring;

import com.API.AccountController;
import com.API.model.AccountDto;
import com.API.model.ErrorResponse;
import com.APP.AccountExamples;
import com.APP.AccountService;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

public class AccountControllerTest {

  @Test
  void shouldReturnAccountsWhenServiceReturnsList() throws Exception {
    AccountService accountService = mock(AccountService.class);
    AccountController controller = new AccountController(accountService);
    when(accountService.getAccounts()).thenReturn(List.of(AccountExamples.oneServiceAccount()));

    ResponseEntity<?> response = controller.getAccounts();

    assertEquals(HttpStatus.OK, response.getStatusCode());
    assertEquals(AccountExamples.oneApiAccount().accountNumber(), ((List<AccountDto>) response.getBody()).get(0).accountNumber());
    assertEquals(AccountExamples.oneApiAccount().balance(), ((List<AccountDto>) response.getBody()).get(0).balance());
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
}
