package com.banking.backend.exception;

public class LoanNotFoundException extends RuntimeException{
	
		
		public LoanNotFoundException(String msg) {
			super(msg);
		}
		
		public LoanNotFoundException() {
			super();
		}
		
}
