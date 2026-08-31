package com.banking.backend.exception;

public class UserNotFoundException extends RuntimeException {
		
	public UserNotFoundException(String msg ) {
		super(msg);
	}
	
}
