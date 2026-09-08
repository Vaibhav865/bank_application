package com.banking.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {
	
	private String message;
    private Long userId;
    private String name;
    private String email;
    private String role;
    private String token;
		
}
