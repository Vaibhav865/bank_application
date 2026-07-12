package com.banking.backend.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "users")
@Data
public class User {
        @Id
        @SequenceGenerator(sequenceName = "UserGenSqn" ,name = "UserGenSqn" , allocationSize = 1 , initialValue = 1)
        @GeneratedValue(strategy = GenerationType.SEQUENCE , generator = "UserGenSqn")
        private long id;

        private String name;
        private  String email;
        private String password;
        private String role;

}
