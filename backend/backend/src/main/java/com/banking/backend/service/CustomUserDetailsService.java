package com.banking.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.info.ProjectInfoProperties.Build;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.banking.backend.exception.UserNotFoundException;
import com.banking.backend.model.User;
import com.banking.backend.repository.UserRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService {

	@Autowired
	private UserRepository userRepository;	
	
	@Override
	public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
		User user = userRepository.findByEmail(email)
								  .orElseThrow( 
										  () -> new  UserNotFoundException("User not found with email:" + email));
		
		
		
		 return org.springframework.security.core.userdetails.User
	                .withUsername(user.getEmail())
	                .password(user.getPassword())
	                .authorities(
	                        new SimpleGrantedAuthority(
	                                "ROLE_" + user.getRole().name()
	                        )
	                )
	                .disabled(user.getStatus().name().equals("INACTIVE")
	                        || user.getStatus().name().equals("BLOCKED")
	                        || user.getStatus().name().equals("PENDING_VERIFICATION"))
	                .build();
	}

}
