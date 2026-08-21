package com.banking.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import javax.xml.transform.sax.SAXTransformerFactory;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data
public class Transaction {
    @Id
    @SequenceGenerator(sequenceName = "UserGenSqn" ,name = "UserGenSqn" , allocationSize = 1 , initialValue = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "UserGenSqn")
    private long id;

    private  String fromAccount;
    private  String toAccount;
    private  Double amount;
    private LocalDateTime date;
}
