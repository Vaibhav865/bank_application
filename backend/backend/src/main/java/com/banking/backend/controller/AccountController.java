package com.banking.backend.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.banking.backend.dto.request.CreateAccountRequest;
import com.banking.backend.dto.response.AccountResponse;
import com.banking.backend.service.IAccountService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/accounts")
public class AccountController {

    @Autowired
    private IAccountService accountService;

    // Create Account
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @PostMapping
    public ResponseEntity<AccountResponse> createAccount(
            @Valid @RequestBody CreateAccountRequest req) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(accountService.createAccount(req));
    }

    // Get accounts of a user
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<AccountResponse>> findAccountsByUser(
            @PathVariable Long userId) {

        List<AccountResponse> accounts =
                accountService.getAccountsByUser(userId);

        return ResponseEntity.ok(accounts);
    }

    // Get account by account number
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping("/{accountNumber}")
    public ResponseEntity<AccountResponse> getAccountByAccountNumber(
            @PathVariable String accountNumber) {

        AccountResponse account =
                accountService.getAccountByNumber(accountNumber);

        return ResponseEntity.ok(account);
    }

    // Get account balance
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @GetMapping("/{accountNumber}/balance")
    public ResponseEntity<BigDecimal> getAccountBalance(
            @PathVariable String accountNumber) {

        BigDecimal balance =
                accountService.getBalance(accountNumber);

        return ResponseEntity.ok(balance);
    }

    // Close account
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/{id}/close")
    public ResponseEntity<String> closeAccount(
            @PathVariable Long id) {

        accountService.closeAccount(id);

        return ResponseEntity.ok(
                "Account has been closed with id " + id
        );
    }
}