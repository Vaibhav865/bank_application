package com.banking.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "accounts")
@Data
public class Account {
        @Id
        @SequenceGenerator(sequenceName = "UserGenSqn" ,name = "UserGenSqn" , allocationSize = 1 , initialValue = 1)
        @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "UserGenSqn")
        private long id;

        private String accountNumber;
        private  Double balance;
        private String accountType;

        @ManyToOne
        @JoinColumn(name = "user_id")
        private User user;
}
