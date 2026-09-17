package com.banking.backend.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.banking.backend.enums.UserStatus;
import com.banking.backend.exception.AccountNotFoundException;
import com.banking.backend.exception.InactiveUserException;
import com.banking.backend.exception.LoanNotFoundException;
import com.banking.backend.exception.UserNotFoundException;
import com.banking.backend.model.Loan;
import com.banking.backend.model.User;
import com.banking.backend.repository.LoanRepository;
import com.banking.backend.repository.UserRepository;

@Service
public class LoanServiceImp implements ILoanService {

    @Autowired
    private LoanRepository loanRepository;

    @Autowired
    private UserRepository userRepo;
    
    
    private User getLogggedInUser() {
    	Authentication authentication =
    									SecurityContextHolder
    									.getContext()
    									.getAuthentication();
    	
    	String email = authentication.getName();
    	
    	return userRepo.findByEmail(email)
    			 	   .orElseThrow(() -> new AccountNotFoundException("Logged In user not found"));
    }
    
    
    public Loan applyLoan(Loan loan){
    	
    	User loggedInUser = getLogggedInUser();
    	
    	
    	User requestedUser  = userRepo.findById(loan.getUser().getId())
    						.orElseThrow(
    						() -> new UserNotFoundException("Can not find user with id:" + loan.getId()));
    	
    	if(loggedInUser.getRole().name().equals("USER")
    		&& !requestedUser.getId().equals(loggedInUser.getId())) {
    		throw new AccessDeniedException( "You are not allowed to apply loan for another user");
    	}
    	
    	
    	if(requestedUser .getStatus() != UserStatus.ACTIVE) {
    		throw new InactiveUserException("User is not active cannot apply for loan");
    	}
    	
    	loan.setUser(requestedUser );
        loan.setStatus("PENDING");
        loan.setAppliedOn(LocalDateTime.now());
        return loanRepository.save(loan);
    }

    
    public List<Loan> getPendingLoans(){
        return loanRepository.findByStatus("PENDING");
    }

    public Loan approveLoan(Long id ){
            Loan loan = loanRepository.findById(id)
            							.orElseThrow(
            										() -> new LoanNotFoundException("Loan not found with id: " + id)
            								);
            
            loan.setStatus("APPROVED");
            return loanRepository.save(loan);
    }

    public Loan rejectLoan(Long id){
        Loan loan = loanRepository.findById(id)
        						 .orElseThrow(
        								 () -> new LoanNotFoundException("Loan not found with id: " + id)
        								 );
        
        loan.setStatus("REJECTED");
        return loanRepository.save(loan);
    }
    
    @Override
    public List<Loan> getMyLoans() {

        User loggedInUser = getLogggedInUser();

        return loanRepository.findByUserId(loggedInUser.getId());
    }
    
}
