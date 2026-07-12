package com.banking.backend.dto;

import lombok.Data;

@Data
public class LoanRequest {
    private Double amount;
    private String reason;
}
