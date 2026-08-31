package com.banking.backend.exception;

public class InsufficientBalanceException extends RuntimeException {
		
		public InsufficientBalanceException (String msg) {
			super(msg);
		}
	
}
