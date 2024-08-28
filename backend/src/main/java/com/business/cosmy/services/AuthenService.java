package com.business.cosmy.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;

import com.business.cosmy.entity.Customers;
import com.business.cosmy.exception.CustomException;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.repositories.AuthenRepository;
import java.util.List;
import java.util.Optional;

@Service
public class AuthenService {
    @Autowired
    private AuthenRepository authenRepository;

    public Optional<Customers> findUserAuthen(String username) {
        return authenRepository.findByUsername(username);
    }

    public List<Customers> findByEmailAndFlagDel(String email, String flagDel) {
        return authenRepository.findByEmailAndFlagDel(email, flagDel);
    }

    public String updatePassword(String email, String passwordHash) throws CustomException {
        try {
            Customers user = authenRepository.findByEmailAndFlagDel(email, "0").get(0);
            user.setPassword(passwordHash);
            authenRepository.save(user);
            return "success";
        } catch (Exception e) {
            throw new CustomException("Error Reset Password");
        }
    }

    

}
