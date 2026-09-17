package com.banking.backend.repository;

import com.banking.backend.model.Loan;
import com.banking.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface LoanRepository extends JpaRepository<Loan,Long> {

        List<Loan> findByUser(User user);
        List<Loan> findByStatus(String status);
        
        List<Loan> findByUserId(Long userId);
}
