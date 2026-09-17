package com.APP;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import org.springframework.stereotype.Service;

@Service
public class AccountService {

    private static final int MIN_DELAY_MS = 200;
    private static final int MAX_DELAY_MS = 1500;
    private static final int GET_ACCOUNTS_SUCCESS_CHANCE = 90;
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

        if (random.nextInt(100) < GET_ACCOUNTS_SUCCESS_CHANCE) {
            List<Account> result = new ArrayList<>(AccountExamples.twoServiceAccounts());
            result.addAll(accounts);
            return result;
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
