package com.API.model;

import com.APP.Account;
import com.fasterxml.jackson.annotation.JsonProperty;
import java.math.BigDecimal;

public record AccountDto(
        @JsonProperty("account-number") String accountNumber,
        double balance,
        @JsonProperty("custom-name") String customName) {
    public static AccountDto fromAccount(Account account) {
        return new AccountDto(
                account.accountNumber(), account.balance().doubleValue(), account.customName());
    }

    public Account toAccount() {
        return new Account(
                this.accountNumber(), BigDecimal.valueOf(this.balance()), this.customName());
    }
}
