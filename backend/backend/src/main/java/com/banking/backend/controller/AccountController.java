package com.banking.backend.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.banking.backend.dto.request.CreateAccountRequest;
import com.banking.backend.dto.response.AccountResponse;
import com.banking.backend.service.IAccountService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/accounts")
//@RequiredArgsConstructo
public class AccountController {

	@Autowired
    private  IAccountService accountService;

    // POST /api/accounts
    @PostMapping
    public ResponseEntity<AccountResponse> createAccount(
            @Valid @RequestBody CreateAccountRequest req) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(accountService.createAccount(req));
    }

    // GET /api/accounts/user/{userId}
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<AccountResponse>> findAccountsByUser(
            @PathVariable Long userId) {

        List<AccountResponse> accounts =
                accountService.getAccountsByUser(userId);

        return ResponseEntity.ok(accounts);
    }

    // GET /api/accounts/{accountNumber}
    @GetMapping("/{accountNumber}")
    public ResponseEntity<AccountResponse> getAccountByAccountNumber(
            @PathVariable String accountNumber) {

        AccountResponse account =
                accountService.getAccountByNumber(accountNumber);

        return ResponseEntity.ok(account);
    }

    // GET /api/accounts/{accountNumber}/balance
    @GetMapping("/{accountNumber}/balance")
    public ResponseEntity<BigDecimal> getAccountBalance(
            @PathVariable String accountNumber) {

        BigDecimal balance =
                accountService.getBalance(accountNumber);

        return ResponseEntity.ok(balance);
    }

    // PUT /api/accounts/{id}/close
    @PutMapping("/{id}/close")
    public ResponseEntity<String> closeAccount(
            @PathVariable Long id) {

        accountService.closeAccount(id);

        return ResponseEntity.ok(
                "Account has been closed with id " + id
        );
    }
}