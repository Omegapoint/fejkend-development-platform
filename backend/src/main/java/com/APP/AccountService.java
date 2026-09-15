package com.APP;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Random;

@Service
public class AccountService {

    private static final int MIN_DELAY_MS = 200;
    private static final int MAX_DELAY_MS = 1500;
    private static final int OUTCOME_COUNT = 3;
    private static final String FAILURE_MESSAGE = "Something went wrong";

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

        int outcome = random.nextInt(OUTCOME_COUNT);

        if (outcome == 0) {
            return AccountExamples.twoServiceAccounts();
        }

        if (outcome == 1) {
            return List.of(AccountExamples.oneServiceAccount());
        }

        throw new IllegalStateException(FAILURE_MESSAGE);
    }
}
