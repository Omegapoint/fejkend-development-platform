package com.APP;


import com.API.model.AccountDto;

import java.math.BigDecimal;
import java.util.List;

public final class AccountExamples {

    public static final String ACCOUNT_1_NUMBER = "NL01BANK0123456789";
    public static final BigDecimal ACCOUNT_1_BALANCE = BigDecimal.valueOf(1250.75);
    public static final String ACCOUNT_1_NAME = "Savings";

    public static final String ACCOUNT_2_NUMBER = "NL02BANK0987654321";
    public static final BigDecimal ACCOUNT_2_BALANCE = BigDecimal.valueOf(320.0);
    public static final String ACCOUNT_2_NAME = "Checking";

    private AccountExamples() {
    }

    public static Account oneServiceAccount() {
        return new Account(ACCOUNT_1_NUMBER, ACCOUNT_1_BALANCE, ACCOUNT_1_NAME);
    }

    public static List<Account> twoServiceAccounts() {
        return List.of(
            oneServiceAccount(),
            new Account(ACCOUNT_2_NUMBER, ACCOUNT_2_BALANCE, ACCOUNT_2_NAME)
        );
    }

    public static AccountDto oneApiAccount() {
        return new AccountDto(ACCOUNT_1_NUMBER, ACCOUNT_1_BALANCE.doubleValue(), ACCOUNT_1_NAME);
    }
}
