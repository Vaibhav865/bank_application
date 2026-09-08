package com.banking.backend.model;

import java.time.LocalDateTime;
import java.util.List;
import com.banking.backend.enums.Role;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.banking.backend.enums.UserStatus;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.Data;
import lombok.EqualsAndHashCode;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.ToString;

@Entity
@Table(name = "users", uniqueConstraints = @UniqueConstraint(columnNames = "email"))
@Data
public class User {
        @Id
        @SequenceGenerator(sequenceName = "UserIdGenSqn" ,name = "UserIdGenSqn" , allocationSize = 1 , initialValue = 1)
        @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "UserIdGenSqn")
        private Long id;
        
        @Column(nullable = false)
        private String name;
        
        @Column(nullable = false , unique = true)
        private  String email;
        
        @Column(nullable = false)
        private String phoneNo;
        
        @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
        @ToString.Exclude
        @EqualsAndHashCode.Exclude
        @Column(nullable = false)
        private String password;
        
        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        private Role role;
        
        @Enumerated(EnumType.STRING)
        @Column(nullable = false)
        private UserStatus status;
        
        @Column(name = "created_at", nullable = false, updatable = false)
        @CreationTimestamp
        private LocalDateTime createdAt;

        @Column(nullable = false)
        private int failedLoginAttempts = 0;
        
        @JsonIgnore
        @OneToMany(mappedBy = "user",fetch = FetchType.LAZY)
        private List<Account> accounts;
        
        @JsonIgnore
        @OneToMany(mappedBy = "user", cascade = CascadeType.ALL , fetch = FetchType.LAZY)
        private List<Loan> loans;
        
        @UpdateTimestamp
        @Column(name = "updatedAt" )
        private LocalDateTime updatedAt;
        
}
