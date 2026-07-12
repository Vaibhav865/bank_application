package com.banking.backend.service;

import com.banking.backend.model.Account;
import com.banking.backend.model.Transaction;

import java.time.LocalDateTime;
import java.util.List;

public interface ITransactionService {

    public String transferFunds(String fromAcc ,String toAcc, Double amount);

    public List<Transaction> getAllTransaction();



}
