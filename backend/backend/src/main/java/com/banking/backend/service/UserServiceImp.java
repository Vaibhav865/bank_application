package com.banking.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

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

}
