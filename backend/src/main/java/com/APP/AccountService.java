package com.APP;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class AccountService {

    private static final int MIN_DELAY_MS = 200;
    private static final int MAX_DELAY_MS = 1500;
    private static final int GET_ACCOUNTS_OUTCOME_COUNT = 4;
    private static final int ADD_ACCOUNT_OUTCOME_COUNT = 5;
    private static final String FAILURE_MESSAGE = "Something went wrong";

    private final List<Account> accounts = new ArrayList<>();

    private final Random random;

    public AccountService() {
        this(new Random());
    }

    public AccountService(Random random) {
        this.random = random;
    }

    public List<Account> getAccounts() throws InterruptedException {
        long delayMs = MIN_DELAY_MS + random.nextInt(MAX_DELAY_MS - MIN_DELAY_MS + 1); // 200-1500
        Thread.sleep(delayMs);

        int outcome = random.nextInt(GET_ACCOUNTS_OUTCOME_COUNT);

        if (outcome == 0) {
            return AccountExamples.twoServiceAccounts();
        }

        if (outcome == 1) {
            return List.of(AccountExamples.oneServiceAccount());
        }

        if (outcome == 2) {
            return accounts;
        }

        throw new IllegalStateException(FAILURE_MESSAGE);
    }

    public void addAccount(Account account) throws InterruptedException {
        long delayMs = MIN_DELAY_MS + random.nextInt(MAX_DELAY_MS - MIN_DELAY_MS + 1); // 200-1500
        Thread.sleep(delayMs);

        int outcome = random.nextInt(ADD_ACCOUNT_OUTCOME_COUNT);

        if (outcome < ADD_ACCOUNT_OUTCOME_COUNT - 1) {
            this.accounts.add(account);
            return;
        }

        throw new IllegalStateException(FAILURE_MESSAGE);
    }
}
