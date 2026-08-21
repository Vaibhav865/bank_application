package com.banking.backend.service;

import com.banking.backend.exception.ResourceNotFoundException;
import com.banking.backend.model.Account;
import com.banking.backend.model.Transaction;
import com.banking.backend.repository.AccountRepository;
import com.banking.backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionServiceImp implements ITransactionService {
    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Transactional
    public String transferFunds(
            String fromAcc,
            String toAcc,
            BigDecimal amount) {

        Account sender = accountRepository
                .findByAccountNumber(fromAcc)
                .orElseThrow(() ->
                        new RuntimeException("Sender account not found"));

        Account receiver = accountRepository
                .findByAccountNumber(toAcc)
                .orElseThrow(() ->
                        new RuntimeException("Receiver account not found"));

        if (sender.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance!");
        }

        sender.setBalance(
                sender.getBalance().subtract(amount)
        );

        receiver.setBalance(
                receiver.getBalance().add(amount)
        );

        accountRepository.save(sender);
        accountRepository.save(receiver);

        Transaction txn = new Transaction();
        txn.setFromAccount(fromAcc);
        txn.setToAccount(toAcc);
//        txn.setAmount(amount);
        txn.setDate(LocalDateTime.now());

        transactionRepository.save(txn);

        return "Transfer successful";
    }

    public List<Transaction> getAllTransaction() {
        return transactionRepository.findAll();
    }

	@Override
	public String transferFunds(String fromAcc, String toAcc, Double amount) {
		// TODO Auto-generated method stub
		return null;
	}

}
