package com.banking.backend.repository;

import com.banking.backend.model.Account;
import com.banking.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AccountRepository extends JpaRepository<Account,Long> {

    Account findByAccountNumber(String accountNumber);
    List<Account> findByUser(User user);
}
