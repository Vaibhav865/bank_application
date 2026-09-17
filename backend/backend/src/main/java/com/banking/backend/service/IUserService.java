package com.banking.backend.service;

import java.util.List;

import com.banking.backend.dto.response.LoginResponse;
import com.banking.backend.model.User;

public interface IUserService {

	User addUser(User user);
	
	String addMultipleUsers(List<User> userls);
	
	User showUserById(Long id);
	
	User findUserByEmail(String email);
	
	User updateUser(Long id, User user);
	
	void deactivateUser(Long id);
	
	List<User> showAllUser();
	
	LoginResponse login(String email, String password);
	
	void changePassword(String currentPassword, String newPassword);
}
