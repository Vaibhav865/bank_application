package com.banking.backend.service;

import com.banking.backend.model.Account;
import com.banking.backend.model.Transaction;
import com.banking.backend.repository.AccountRepository;
import com.banking.backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TransactionServiceImp implements ITransactionService {
    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private TransactionRepository transactionRepository;

    @Transactional
    public String transferFunds(String fromAcc ,String toAcc, Double amount){
        Account sender = accountRepository.findByAccountNumber(fromAcc);
        Account receiver = accountRepository.findByAccountNumber(toAcc);

        if(sender == null || receiver == null){
            throw new RuntimeException("Account not found");
        }
        if(sender.getBalance() < amount){
          throw  new RuntimeException("Insufficient balance!");
        }
        sender.setBalance(sender.getBalance() - amount);
        receiver.setBalance(receiver.getBalance() + amount);

        accountRepository.save(sender);
        accountRepository.save(receiver);

        Transaction txn = new Transaction();
        txn.setFromAccount(fromAcc);
        txn.setToAccount(toAcc);
        txn.setAmount(amount);
        txn.setDate(LocalDateTime.now());
        transactionRepository.save(txn);

        return "Transfer succesfull ";
    }

    public List<Transaction> getAllTransaction() {
        return transactionRepository.findAll();
    }

}
