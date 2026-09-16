package com.API;

import com.API.model.AccountDto;
import com.API.model.ErrorResponse;
import com.APP.AccountService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/exp-api")
public class AccountController {

    private static final String ERROR_STATUS = "error";
    private static final String ERROR_MESSAGE = "Something went wrong";

    private final AccountService accountService;

    public AccountController(AccountService accountService) {
        this.accountService = accountService;
    }

    @Operation(
        summary = "Get accounts",
        description = "Returns stored accounts"
    )
    @ApiResponses (value = {
        @ApiResponse(responseCode = "200", description = "Successfully retrieved accounts"),
        @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    @GetMapping("/accounts")
    public ResponseEntity<Object> getAccounts() {
        try {
            List<AccountDto> accounts = accountService.getAccounts().stream()
                .map(AccountDto::fromAccount)
                .toList();
            return ResponseEntity.ok(accounts);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
          return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(new ErrorResponse(ERROR_STATUS, ERROR_MESSAGE));
        } catch (RuntimeException e) {
          return ResponseEntity
            .status(HttpStatus.INTERNAL_SERVER_ERROR)
            .body(new ErrorResponse(ERROR_STATUS, ERROR_MESSAGE));
        }
    }

    @Operation(
        summary = "Add an account",
        description = "Creates a new account using an account number, balance, and custom name."
    )
    @ApiResponses (value = {
        @ApiResponse(responseCode = "200", description = "Successfully added account"),
        @ApiResponse(responseCode = "400", description = "Incorrect body"),
        @ApiResponse(responseCode = "500", description = "Internal server error")
    })
    @PostMapping("/add_account")
    public ResponseEntity<Object> addAccount(@RequestParam("Account number") String accountNumber,
                                               @RequestParam("Balance") double balance,
                                               @RequestParam("Custom name") String customName) {
        try {
            accountService.addAccount(new AccountDto(accountNumber, balance, customName).toAccount());
            return ResponseEntity.ok().build();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse(ERROR_STATUS, ERROR_MESSAGE));
        } catch (RuntimeException e) {
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse(ERROR_STATUS, ERROR_MESSAGE));
        }
    }
}
