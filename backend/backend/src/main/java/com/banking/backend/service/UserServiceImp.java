package com.banking.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.banking.backend.enums.UserStatus;
import com.banking.backend.exception.ResourceNotFoundException;
import com.banking.backend.model.User;
import com.banking.backend.repository.UserRepository;

@Service
public class UserServiceImp implements IUserService {
	@Autowired
	UserRepository userRepo;

	@Override
	public User addUser(User user) {
		return userRepo.save(user);
	}

	@Override
	public String addMultipleUsers(List<User> userls) {
		userRepo.saveAll(userls);
		return  userls.size()+" users has been saved";
	}

	
	
	@Override
	public User showUserById(Long id) {
		return userRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Invalid id "));
	}

	@Override
	public List<User> showAllUser() {
		return userRepo.findAll();
	}

	@Override
	public User findUserByEmail(String email) {
		return userRepo.findByEmail(email)
				.orElseThrow( () -> new ResourceNotFoundException("User not found with email: " + email));
	}

	@Override
	public User updateUser(Long id, User user) {
		User existingUser = userRepo.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("User not found with id :" + id));
		
		existingUser.setName(user.getName());
		existingUser.setEmail(user.getEmail());
		existingUser.setPhoneNo(user.getPhoneNo());
		return userRepo.save(existingUser);
	}

	@Override
	public void deactivateUser(Long id) {
		User user = userRepo.findById(id)
							.orElseThrow(() -> new ResourceNotFoundException("Invalid User Id cant find user with id " + id));
		user.setStatus(UserStatus.INACTIVE);
		userRepo.save(user);
	}
	
	

}
