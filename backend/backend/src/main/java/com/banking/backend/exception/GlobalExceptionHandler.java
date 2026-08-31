package com.banking.backend.exception;

import java.time.LocalDateTime;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {
	
		
		@ExceptionHandler(ResourceNotFoundException.class)
		public ResponseEntity<Map<String,Object>> handleResourceNotFound(
													ResourceNotFoundException ex
													){
				
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
								 .body(Map.of(
										 		"timestamp", LocalDateTime.now(),
										 		"status",404,
										 		"error","Not Found",
										 		"message",ex.getMessage()
										 		
										 	 ));
		}
		
		
		@ExceptionHandler(AccountNotFoundException.class)
		public ResponseEntity<Map<String,Object>> handleAccountNotFounde(
								AccountNotFoundException ex
								){
			return ResponseEntity.status(HttpStatus.NOT_FOUND)
								 .body(Map.of(
										 		"timestamp",LocalDateTime.now(),
										 		"status",404,
										 		"error","Account Not Found",
										 		"message",ex.getMessage()
										 		
										 	 ));
		}
		
		
		@ExceptionHandler(InsufficientBalanceException.class)
	    public ResponseEntity<Map<String, Object>> handleInsufficientBalance(
	            InsufficientBalanceException ex) {

	        return ResponseEntity
	                .status(HttpStatus.BAD_REQUEST)
	                .body(Map.of(
	                        "timestamp", LocalDateTime.now(),
	                        "status", 400,
	                        "error", "Insufficient Balance",
	                        "message", ex.getMessage()
	                ));
	    }

		
	    @ExceptionHandler(InvalidTransferException.class)
	    public ResponseEntity<Map<String, Object>> handleInvalidTransfer(
	            InvalidTransferException ex) {

	        return ResponseEntity
	                .status(HttpStatus.BAD_REQUEST)
	                .body(Map.of(
	                        "timestamp", LocalDateTime.now(),
	                        "status", 400,
	                        "error", "Invalid Transfer",
	                        "message", ex.getMessage()
	                ));
	    }

	    
	    @ExceptionHandler(IllegalArgumentException.class)
	    public ResponseEntity<Map<String, Object>> handleIllegalArgument(
	            IllegalArgumentException ex) {

	        return ResponseEntity
	                .status(HttpStatus.BAD_REQUEST)
	                .body(Map.of(
	                        "timestamp", LocalDateTime.now(),
	                        "status", 400,
	                        "error", "Bad Request",
	                        "message", ex.getMessage()
	                ));
	    }
		
	    @ExceptionHandler(UserNotFoundException.class)
	    public ResponseEntity<Map<String, Object>> handleUserNotFound(
	            UserNotFoundException ex) {

	        return ResponseEntity
	                .status(HttpStatus.NOT_FOUND)
	                .body(Map.of(
	                        "timestamp", LocalDateTime.now(),
	                        "status", 404,
	                        "error", "User Not Found",
	                        "message", ex.getMessage()
	                ));
	    }
	    
	    
	    @ExceptionHandler(InactiveUserException.class)
	    public ResponseEntity<Map<String, Object>> handleInactiveUser(
	            InactiveUserException ex) {

	        return ResponseEntity
	                .status(HttpStatus.BAD_REQUEST)
	                .body(Map.of(
	                        "timestamp", LocalDateTime.now(),
	                        "status", 400,
	                        "error", "Inactive User",
	                        "message", ex.getMessage()
	                ));
	    }
	

	    @ExceptionHandler(LoanNotFoundException.class)
	    public ResponseEntity<Map<String, Object>> handleLoanNotFound(
	            LoanNotFoundException ex) {

	        return ResponseEntity
	                .status(HttpStatus.NOT_FOUND)
	                .body(Map.of(
	                        "timestamp", LocalDateTime.now(),
	                        "status", 404,
	                        "error", "Loan Not Found",
	                        "message", ex.getMessage()
	                ));
	    }
	    
	    
}



















