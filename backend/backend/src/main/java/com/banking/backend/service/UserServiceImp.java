package com.banking.backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.banking.backend.dto.response.LoginResponse;
import com.banking.backend.enums.UserStatus;
import com.banking.backend.exception.AccountNotFoundException;
import com.banking.backend.exception.InactiveUserException;
import com.banking.backend.exception.ResourceNotFoundException;
import com.banking.backend.model.User;
import com.banking.backend.repository.UserRepository;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.access.AccessDeniedException;

@Service
public class UserServiceImp implements IUserService {
	@Autowired
	UserRepository userRepo;

	@Autowired
	private PasswordEncoder passwordEncoder;
	
	@Autowired
	private JwtService jwtService;
	
	@Override
	public User addUser(User user) {
//		IO.println("plain pass" + user.getPassword());
		user.setPassword(passwordEncoder.encode(user.getPassword()));
//		IO.println("Encrypted pass" + user.getPassword());
		return userRepo.save(user);
	}

	@Override
	public String addMultipleUsers(List<User> userls) {
		for(User user : userls) {
			user.setPassword(passwordEncoder.encode(user.getPassword())
							);
		}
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
	            .orElseThrow(() ->
	                    new ResourceNotFoundException(
	                            "User not found with id: " + id
	                    )
	            );

	    Authentication authentication =
	            SecurityContextHolder.getContext().getAuthentication();

	    String loggedInEmail = authentication.getName();

	    User loggedInUser = userRepo.findByEmail(loggedInEmail)
	            .orElseThrow(() ->
	                    new ResourceNotFoundException(
	                            "Logged in user not found"
	                    )
	            );

	    // USER can update only their own profile
	    if (loggedInUser.getRole().name().equals("USER")
	            && !loggedInUser.getId().equals(id)) {

	        throw new AccessDeniedException(
	                "You are not allowed to update another user's profile"
	        );
	    }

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
	
	@Override
	public LoginResponse login(String email, String password) {
		
		User user = userRepo.findByEmail(email).orElseThrow(() 
							-> new AccountNotFoundException("Cannot find account") );
		
		if(!passwordEncoder.matches(password, user.getPassword())){
			throw new UsernameNotFoundException("Invalid email or password");
		}
		
		if(user.getStatus() == UserStatus.INACTIVE) {
			throw new InactiveUserException("User account is inactive");
		}
		
		String token = jwtService.generateToken(user.getEmail());
		
		return new LoginResponse(
				"Logic Successful ", user.getId(),
				user.getName(),
				user.getEmail(),
				user.getRole().name(),
				token
				);
	}
	
	
	@Override
	public void changePassword(String currentPassword, String newPassword) {
	
			Authentication authentication = SecurityContextHolder
											 .getContext()
											 .getAuthentication();
			
			IO.println("service changepss () start");
			String email = authentication.getName();
			
			User loggedInUser = userRepo.findByEmail(email)
										.orElseThrow(() -> 
											new ResourceNotFoundException("Logged in user not found")
										);
			
			if(!passwordEncoder.matches(currentPassword, loggedInUser.getPassword())) {
				throw new IllegalArgumentException(
		                "Current password is incorrect"
		        );
			}
				
			if(newPassword == null || newPassword.trim().isEmpty()) {
				throw new IllegalArgumentException(
		                "New password cannot be empty"
		        );
			}
			
			if (newPassword.length() < 8) {
		        throw new IllegalArgumentException(
		                "New password must contain at least 8 characters"
		        );
		    }

		    if (passwordEncoder.matches(
		            newPassword,
		            loggedInUser.getPassword()
		    )) {
		        throw new IllegalArgumentException(
		                "New password must be different from current password"
		        );
		    }

		    loggedInUser.setPassword(
		            passwordEncoder.encode(newPassword)
		    );

		    userRepo.save(loggedInUser);
		    IO.println("service changepss () end");
		
			
	}

}


