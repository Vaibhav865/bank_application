package com.banking.backend.service;

import java.math.BigDecimal;
//import java.nio.file.AccessDeniedException;
import java.util.List;

import org.springframework.security.access.AccessDeniedException;

//import javax.security.auth.login.AccountNotFoundException;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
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
	    
	    
	    private User getLoggedInUser()  {
	    	Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
	    	String email = authentication.getName();
	    	
	    	return userRepository
	    						.findByEmail(email)
	    						.orElseThrow(()-> new ResourceNotFoundException("Logged-in user not found"));
	    }
	    
	
	@Override
	public AccountResponse createAccount(CreateAccountRequest request) {
		
		User loggedUser = getLoggedInUser();
		
		User accountOwner;
		
		if(loggedUser.getRole().name().equals("ADMIN")) {
			accountOwner = userRepository.findById(request.getUserId())
										 .orElseThrow(() -> new ResourceNotFoundException("User not found"));
			
		} else {
			if(!loggedUser.getId().equals(request.getUserId())) {
				throw new AccessDeniedException(
	                    "You cannot create an account for another user"
	            );
			}
			accountOwner=loggedUser;
		}
		
		
		Account account = Account.builder()
				.accountNumber(generator.generateAccountNumber())
				.balance(request.getInitialBalance())
				.accountType(request.getAccountType())
				.status(AccountStatus.ACTIVE)
				.user(accountOwner)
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
		
		User loggedInUser = getLoggedInUser();
		
		if(! loggedInUser.getId().equals(userId)
			&& loggedInUser.getRole().name().equals("USER")) {
			throw new AccessDeniedException(
	                "You are not allowed to access this user's accounts"
	        );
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
						
		User loggedUser = getLoggedInUser();
		
		if(loggedUser.getRole().name().equals("USER")
			&& !account.getUser().getId().equals(loggedUser.getId())) {
			 throw new AccessDeniedException(
		                "You are not allowed to access this account"
		        );
		}
		return mapToResponse(account);
	}

	
	@Override
	public BigDecimal getBalance(String accountNumber) {
		Account acc = accountRepository.findByAccountNumber(accountNumber)
						 .orElseThrow(() -> new ResourceNotFoundException("Account not found with id "+ accountNumber));
		
		User loggedUser = getLoggedInUser();
		if(loggedUser.getRole().name().equals("USER")
		   && !acc.getUser().getId().equals(loggedUser.getId())) {
			throw new AccessDeniedException(
	                "You are not allowed to access this account"
	        );
		}
		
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










