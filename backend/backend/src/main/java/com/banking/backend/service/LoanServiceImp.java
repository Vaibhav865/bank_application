package com.banking.backend.service;

import com.banking.backend.model.Loan;
import com.banking.backend.repository.LoanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LoanServiceImp implements ILoanService {

    @Autowired
    private LoanRepository loanRepository;

    public Loan applyLoan(Loan loan){
        loan.setStatus("PENDING");
        loan.setAppliedOn(LocalDateTime.now());
        return loanRepository.save(loan);
    }

    public List<Loan> getPendingLoans(){
        return loanRepository.findByStatus("PENDING");
    }

    public Loan approveLoan(Long id ){
            Loan loan = loanRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Invalid id "));
            loan.setStatus("APPROVED");
            return loanRepository.save(loan);
    }

    public Loan rejectLoan(Long id){
        Loan loan = loanRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Invalid Id") );
        loan.setStatus("REJECTED");
        return loanRepository.save(loan);
    }
}
