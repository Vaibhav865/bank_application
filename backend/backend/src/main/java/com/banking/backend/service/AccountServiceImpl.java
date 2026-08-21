package com.banking.backend.service;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.stereotype.Service;

import com.banking.backend.dto.request.CreateAccountRequest;
import com.banking.backend.dto.response.AccountResponse;
import com.banking.backend.enums.AccountStatus;
import com.banking.backend.exception.AccountAlreadyClosedException;
import com.banking.backend.exception.ResourceNotFoundException;
import com.banking.backend.model.Account;
import com.banking.backend.model.User;
import com.banking.backend.repository.AccountRepository;
import com.banking.backend.repository.UserRepository;
import com.banking.backend.util.AccountNumberGenerator;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements IAccountService {
		
		private final UserRepository userRepository;
	    private final AccountRepository accountRepository;
	    private final AccountNumberGenerator generator;
	
	@Override
	public AccountResponse createAccount(CreateAccountRequest request) {
		User user = userRepository.findById(request.getUserId())
				.orElseThrow( () -> new ResourceNotFoundException("User not found"));
			
		Account account = Account.builder()
				.accountNumber(generator.generateAccountNumber())
				.balance(request.getInitialBalance())
				.accountType(request.getAccountType())
				.status(AccountStatus.ACTIVE)
				.user(user)
				.build();
		Account savedAccount = accountRepository.save(account);

		return mapToResponse(savedAccount);
	
	}
	
	private AccountResponse mapToResponse(Account account) {

	    AccountResponse response = new AccountResponse();

	    response.setId(account.getId());
	    response.setAccountNumber(account.getAccountNumber());
	    response.setBalance(account.getBalance());
	    response.setAccountType(account.getAccountType());
	    response.setStatus(account.getStatus());

	    return response;
	}

	@Override
	public List<AccountResponse> getAccountsByUser(Long userId) {
		if(!userRepository.existsById(userId)) {
			throw new ResourceNotFoundException("User not found");
		}
		
		return accountRepository.findByUserId(userId)
				.stream()
				.map(this::mapToResponse)
				.toList();
	}

	@Override
	public AccountResponse getAccountByNumber(String accountNumber) {
		Account account = accountRepository
						  .findByAccountNumber(accountNumber)
						  .orElseThrow(() -> new ResourceNotFoundException("Account not found" +accountNumber));
						  return mapToResponse(account);
	}

	@Override
	public BigDecimal getBalance(String accountNumber) {
		Account acc = accountRepository.findByAccountNumber(accountNumber)
						 .orElseThrow(() -> new ResourceNotFoundException("Account not found with id "+ accountNumber));
		return acc.getBalance();
	}

	@Override
	public void closeAccount(Long accountId) {
		Account acc = accountRepository.findById(accountId)
									   .orElseThrow(() -> new ResourceNotFoundException("Account not found with id "+ accountId));
		
		if (acc.getStatus() == AccountStatus.CLOSED) {
		    throw new AccountAlreadyClosedException(
		        "Account is already closed"
		    );
		}
		
		if(acc.getBalance().compareTo(BigDecimal.ZERO) > 0) {
			 throw new RuntimeException( "Cannot close account with remaining balance");
		}
		
		acc.setStatus(AccountStatus.CLOSED);
		accountRepository.save(acc);
										
	}	

}










