package com.banking.backend.controller;

import com.banking.backend.model.Loan;
import com.banking.backend.service.ILoanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "http://localhost:3000")
public class LoanController {

    @Autowired
    public ILoanService loanService;

    @PostMapping("/apply")
    public ResponseEntity<?> apply(@RequestBody Loan loan){
        return ResponseEntity.ok(loanService.applyLoan(loan));
    }


    @GetMapping("/pending")
    public ResponseEntity<?> pending() {
        return ResponseEntity.ok(loanService.getPendingLoans());
    }

    @PutMapping("/approve/{id}")
    public ResponseEntity<?> approve(@PathVariable Long id) {
        return ResponseEntity.ok(loanService.approveLoan(id));
    }

    @PutMapping("/reject/{id}")
    public ResponseEntity<?> reject(@PathVariable Long id) {
        return ResponseEntity.ok(loanService.rejectLoan(id));
    }

}
