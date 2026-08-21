package com.banking.backend.dto.request;

import java.math.BigDecimal;

import com.banking.backend.enums.AccountType;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CreateAccountRequest {
		
		@NotNull
	    private Long userId;

	    @NotNull
	    private AccountType accountType;

	    @PositiveOrZero
	    private BigDecimal initialBalance;
		
}
