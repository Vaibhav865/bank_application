package com.banking.backend.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.Data;
@Entity
@Table(name = "loans")
@Data
public class Loan {
    @Id
    @SequenceGenerator(sequenceName = "LoanIdGenSqn" ,name = "LoanIdGenSqn" , allocationSize = 1 , initialValue = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "LoanIdGenSqn")
    private Long id ;

    private BigDecimal amount;
    private String status;
    
    private String reason;
    private LocalDateTime appliedOn;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
