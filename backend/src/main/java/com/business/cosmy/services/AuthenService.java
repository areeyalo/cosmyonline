package com.business.cosmy.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.ResourceAccessException;

import com.business.cosmy.entity.Users;
import com.business.cosmy.exception.CustomException;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.repositories.AuthenRepository;
import java.util.List;

@Service
public class AuthenService {
    @Autowired
    private AuthenRepository authenRepository;

    public List<Users> findUserAuthen(String username) {
        return authenRepository.findByUsername(username);
    }

    public List<Users> findByEmailAndFlagDel(String email, String flagDel) {
        return authenRepository.findByEmailAndFlagDel(email, flagDel);
    }

    public String updatePassword(String email, String passwordHash) throws CustomException {
        try {
            Users user = authenRepository.findByEmailAndFlagDel(email, "0").get(0);
            user.setPassword(passwordHash);
            authenRepository.save(user);
            return "success";
        } catch (Exception e) {
            throw new CustomException("Error Reset Password");
        }

    }

}
