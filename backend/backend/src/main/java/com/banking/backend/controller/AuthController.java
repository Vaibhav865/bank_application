package com.banking.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.banking.backend.dto.request.LoginRequest;
import com.banking.backend.dto.response.LoginResponse;
import com.banking.backend.service.IUserService;

@RestController
@RequestMapping("/auth")
public class AuthController {

	 	@Autowired
	    private IUserService userService;
	
	 	@GetMapping("/test")
	 	public ResponseEntity<String> test() {
	 	    return ResponseEntity.ok("Auth API is working");
	 	}
	 	
	    @PostMapping("/login")
	    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest req){
	    	
	    	LoginResponse response = userService.login(req.getEmail(), req.getPassword());
	    	return  ResponseEntity.ok(response);
	    }
	    
}
