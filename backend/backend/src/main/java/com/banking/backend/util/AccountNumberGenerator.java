package com.banking.backend.util;

import org.springframework.stereotype.Component;

@Component
public class AccountNumberGenerator {
	 public String generateAccountNumber() {
	        return "SBI" + System.currentTimeMillis();
	    }
}
