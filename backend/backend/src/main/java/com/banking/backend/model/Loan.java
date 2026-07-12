package com.banking.backend.model;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;
@Entity
@Table(name = "loans")
@Data
public class Loan {
    @Id
    @SequenceGenerator(sequenceName = "UserGenSqn" ,name = "UserGenSqn" , allocationSize = 1 , initialValue = 1)
    @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "UserGenSqn")
    private Long id ;

    private Double amount;
    private String status;
    private String reason;
    private LocalDateTime appliedOn;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user;
}
