package com.APP;

import java.math.BigDecimal;

public record Account(
    String accountNumber,
    BigDecimal balance,
    String customName
) {}
