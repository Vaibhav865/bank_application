package com.banking.backend.controller;

import com.banking.backend.config.CorsConfig;
import com.banking.backend.service.UserServiceImp;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.banking.backend.model.User;
import com.banking.backend.service.IUserService;

@RestController
@RequestMapping("/user")
public class UserController {

	
	@Autowired
    private IUserService userService;

	

    // Create User
    @PostMapping("/create")
    public ResponseEntity<User> createUser(@RequestBody User user) {
//        System.out.println("CONTROLLER PASSWORD = " + user.getPassword());

        User savedUser = userService.addUser(user);

        return new ResponseEntity<>(savedUser, HttpStatus.CREATED);
    }

    // Get User by ID
    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {

        User user = userService.showUserById(id);

        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    // Get all Users
    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public ResponseEntity<List<User>> getAllUsers() {

        List<User> users = userService.showAllUser();

        return new ResponseEntity<>(users, HttpStatus.OK);
    }

    // Create multiple Users
    @PostMapping("/create-multiple")
    public ResponseEntity<String> createMultipleUsers(
            @RequestBody List<User> users) {

        String message = userService.addMultipleUsers(users);

        return new ResponseEntity<>(message, HttpStatus.CREATED);
    }
    
    
    //find user by mail id
    @GetMapping("/email/{email}")
    public ResponseEntity<User> getUserByEmail(@PathVariable String email){ 	
    	User user = userService.findUserByEmail(email);
    	return new ResponseEntity<User>(user,HttpStatus.OK);
    }
    
    
    //update user 
    @PutMapping("/update/{id}")
    public ResponseEntity<User> updatedUser(
    			@PathVariable Long id,
    			@RequestBody User user
    			){	
    	User updatedUser = userService.updateUser(id, user);
    	return new ResponseEntity<User> (updatedUser , HttpStatus.OK);
    }
    
    //update userStatus
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/deactivate/{id}")
    public ResponseEntity<String> updateUserStatusById(@PathVariable Long id){
    	userService.deactivateUser(id);
    	return new ResponseEntity<String> ("User deactived successfully." , HttpStatus.OK);
    }
     
    
}