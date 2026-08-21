package com.banking.backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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
}