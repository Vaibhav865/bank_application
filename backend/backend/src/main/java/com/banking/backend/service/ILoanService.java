package com.banking.backend.service;

import com.banking.backend.model.Loan;

import java.time.LocalDateTime;
import java.util.List;

public interface ILoanService {

    public Loan applyLoan(Loan loan);

    public List<Loan> getPendingLoans();

    public Loan approveLoan(Long id );

    public Loan rejectLoan(Long id);

    List<Loan> getMyLoans();
}
