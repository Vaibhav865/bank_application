package com.banking.backend.service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
//import org.springframework.security.core.userdetails.User;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.banking.backend.enums.AccountStatus;
import com.banking.backend.exception.AccountNotFoundException;
import com.banking.backend.exception.InsufficientBalanceException;
import com.banking.backend.exception.InvalidTransferException;
import com.banking.backend.exception.ResourceNotFoundException;
import com.banking.backend.model.Account;
import com.banking.backend.model.Transaction;
import com.banking.backend.model.User;
import com.banking.backend.repository.AccountRepository;
import com.banking.backend.repository.TransactionRepository;
import com.banking.backend.repository.UserRepository;

@Service
public class TransactionServiceImp implements ITransactionService {
    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    
    private User getLoggedInUser() {
    	Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
    	
    	String email = authentication.getName();
    	
    	return userRepository
    						.findByEmail(email)
    						.orElseThrow(
    								() -> new ResourceNotFoundException("Logged In user not found"
    						));
    }
    
    
    @Override
    @Transactional
    public String transferFunds(
            String fromAcc,
            String toAcc,
            BigDecimal amount) {

        if (fromAcc.equals(toAcc)) {
            throw new InvalidTransferException(
                    "Sender and receiver can not be same"
            );
        }

        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new InvalidTransferException(
                    "Transfer amount must be greater than zero"
            );
        }

        Account sender = accountRepository
                .findByAccountNumber(fromAcc)
                .orElseThrow(() ->
                        new AccountNotFoundException(
                                "Sender account not found"
                        ));
        

        Account receiver = accountRepository
                .findByAccountNumber(toAcc)
                .orElseThrow(() ->
                        new AccountNotFoundException(
                                "Receiver account not found"
                        ));

        User loggedInUser = getLoggedInUser();
        
        if(loggedInUser.getRole().name().equals("USER")
        	&& ! sender.getUser().getId().equals(loggedInUser.getId())
        	) {
        	throw new AccessDeniedException("You are not allowed to transfer money from this account");
        }
        
        if (sender.getStatus() != AccountStatus.ACTIVE) {
            throw new InvalidTransferException(
                    "Sender account is not active"
            );
        }

        if (receiver.getStatus() != AccountStatus.ACTIVE) {
            throw new InvalidTransferException(
                    "Receiver account is not active"
            );
        }

        if (sender.getBalance().compareTo(amount) < 0) {
            throw new InsufficientBalanceException(
                    "Insufficient Balance"
            );
        }

        sender.setBalance(
                sender.getBalance().subtract(amount)
        );

        receiver.setBalance(
                receiver.getBalance().add(amount)
        );

        accountRepository.save(sender);
        accountRepository.save(receiver);

        Transaction transaction = new Transaction();

        transaction.setFromAccount(fromAcc);
        transaction.setToAccount(toAcc);
        transaction.setAmount(amount);
        transaction.setDate(LocalDateTime.now());

        transactionRepository.save(transaction);

        return "Transfer successful";
    }
    
    //get All transactions
    public List<Transaction> getAllTransaction() {
        return transactionRepository.findAll();
    }

    //get transaction by account number
    public List<Transaction> getTransactionHistory(String accountNumber){
    	
    
    	Account account = accountRepository
    						.findByAccountNumber(accountNumber)
    						.orElseThrow(
    						() ->  new AccountNotFoundException("Account not found: "+ accountNumber));
    	
    	User loggedInUser = getLoggedInUser();
    	
    	if(loggedInUser.getRole().name().equals("USER")
    		&& !account.getUser().getId().equals(loggedInUser.getId())) {
    		
    		 throw new AccessDeniedException(
    	                "You are not allowed to view this account's transactions"
    	        );
    		
    	}
    	
		return 	transactionRepository
				.findByFromAccountOrToAccount(accountNumber, accountNumber);
    	
    }

}





















