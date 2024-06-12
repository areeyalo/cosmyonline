package com.business.cosmy.services;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.Users;
import com.business.cosmy.repositories.AuthenRepository;
import java.util.List;
@Service
public class AuthenService {
    @Autowired
    private AuthenRepository authenRepository;

    public List<Users> findUserAuthen(String username){
         return authenRepository.findByUsername(username);
    }
}
