package com.banking.backend.exception;

public class AccountAlreadyClosedException extends RuntimeException{

	public AccountAlreadyClosedException(String message) {
		super(message);
	}

}
