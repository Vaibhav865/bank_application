package com.banking.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.banking.backend.dto.request.ChangePasswordRequest;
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
    
    
    // Update User
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @PutMapping("/update/{id}")
    public ResponseEntity<User> updatedUser(
            @PathVariable Long id,
            @RequestBody User user
    ) {
        User updatedUser = userService.updateUser(id, user);

        return new ResponseEntity<>(updatedUser, HttpStatus.OK);
    }
    
    //update userStatus
    @PreAuthorize("hasRole('ADMIN')")
    @PutMapping("/deactivate/{id}")
    public ResponseEntity<String> updateUserStatusById(@PathVariable Long id){
    	userService.deactivateUser(id);
    	return new ResponseEntity<String> ("User deactived successfully." , HttpStatus.OK);
    }
     
    @PreAuthorize("hasAnyRole('USER', 'ADMIN')")
    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(
            @RequestBody ChangePasswordRequest request
    ) {
    		
    	IO.println("User COntroller ChangePass(Start)");
    	
        userService.changePassword(
                request.getCurrentPassword(),
                request.getNewPassword()
        );

        IO.println("User COntroller ChangePass(end)");
        return ResponseEntity.ok(
                Map.of("message", "Password updated successfully")
        );
    }
    
}