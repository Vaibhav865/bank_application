package com.banking.backend.model;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.banking.backend.enums.AccountStatus;
import com.banking.backend.enums.AccountType;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "accounts")
@Builder
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Account {
        @Id
        @SequenceGenerator(sequenceName = "AccNoGenSqn" ,name = "AccNoGenSqn" , allocationSize = 1 , initialValue = 1)
        @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "AccNoGenSqn")
        private Long id;

        @Column(nullable = false, unique = true, length = 20)
        private String accountNumber;

        @Column(nullable = false, precision = 19, scale = 2)
        private BigDecimal balance;

        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        private AccountType accountType;

        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        private AccountStatus status;

        @ManyToOne(fetch = FetchType.LAZY)
        @JoinColumn(name = "user_id", nullable = false)
        private User user;

        @CreationTimestamp
        @Column(nullable = false, updatable = false)
        private LocalDateTime createdAt;

        @UpdateTimestamp
        @Column(nullable = false)
        private LocalDateTime updatedAt;
}
