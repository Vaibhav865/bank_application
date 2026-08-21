package com.banking.backend.service;

import java.math.BigDecimal;
import java.util.List;

import com.banking.backend.dto.request.CreateAccountRequest;
import com.banking.backend.dto.response.AccountResponse;

public interface IAccountService {
		
	AccountResponse createAccount( CreateAccountRequest request);
	
	List<AccountResponse> getAccountsByUser(Long userId);
	
	AccountResponse getAccountByNumber(String accountNumber);
	
	BigDecimal getBalance(String accountNumber);

    void closeAccount(Long accountId);
	
}
