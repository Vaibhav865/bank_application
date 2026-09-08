package com.banking.backend.controller;

import com.banking.backend.dto.request.TransferRequest;
import com.banking.backend.service.ITransactionService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "http://localhost:3000")
public class TransactionController {

    @Autowired
    private ITransactionService transactionService;

    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @PostMapping("/transfer")
    public ResponseEntity<?> transfer(
            @RequestBody TransferRequest req) {

        String result = transactionService.transferFunds(
                req.getFromAccount(),
                req.getToAccount(),
                req.getAmount()
        );

        return ResponseEntity.ok(
                Map.of("message", result)
        );
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/history")
    public ResponseEntity<?> history() {

        return ResponseEntity.ok(
                transactionService.getAllTransaction()
        );
    }

    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping("/history/{accountNumber}")
    public ResponseEntity<?> getTransactionHistory(
            @PathVariable String accountNumber) {

        return ResponseEntity.ok(
                transactionService.getTransactionHistory(accountNumber)
        );
    }
}