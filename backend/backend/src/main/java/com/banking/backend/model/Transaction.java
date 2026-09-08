package com.banking.backend.model;

import jakarta.persistence.*;
import lombok.Data;


import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data
public class Transaction {
    @Id
    @SequenceGenerator(sequenceName = "TransactionGenSqn" ,name = "TransactionGenSqn" , allocationSize = 1 , initialValue = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "TransactionGenSqn")
    private long id;

    private  String fromAccount;
    private  String toAccount;
    private  BigDecimal amount;
    private LocalDateTime date;
}
