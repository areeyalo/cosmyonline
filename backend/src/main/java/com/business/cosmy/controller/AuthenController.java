package com.business.cosmy.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.LoginDTO;
import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.entity.Users;
import com.business.cosmy.responses.JwtResponse;
import com.business.cosmy.services.AuthenService;
import com.business.cosmy.services.HashingService;
import com.business.cosmy.services.ProfileSerivce;
import com.business.cosmy.utils.JwtUtil;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/auth")
public class AuthenController {

    @Autowired
    AuthenService authenService;

    @Autowired
    HashingService hashingService;
    
    @Autowired
    ProfileSerivce profileSerivce;

    @Autowired
    JwtUtil jwtUtil;

    @PostMapping("/signin")
    public ResponseEntity<?> authen(@RequestBody LoginDTO login) {
        String username = login.getUsername().trim();
        String password = login.getPassword().trim();
        String passwordHash = hashingService.HashStringToSHA256(password);
        System.out.println("Password Hash:" + passwordHash);

        Optional<Customers> users = authenService.findUserAuthen(username);
        System.out.println("authen: " + users);
        Customers user = users.get();
        String passwordDb = user.getPassword().trim();
        if (passwordHash.equals(passwordDb)) // validate
        {
            String jwt2 = jwtUtil.generateJwtTokenMember(user);
            Profile product = profileSerivce.findProfileByCustomerId(user.getId());
            if(product.getCompanyCodeMember() != null) {
            JwtResponse response = new JwtResponse(jwt2, username, user.getEmail(), product.getCompanyMember().getCompanyCode(),
                    user.getId());
            return ResponseEntity.ok(response);
            }else {
            	JwtResponse response = new JwtResponse(jwt2, username, user.getEmail(), user.getCompanyCode(),
                        user.getId());
            	return ResponseEntity.ok(response);
            }
        } else {
            JwtResponse response = new JwtResponse("", username, "", "", 0);
            return ResponseEntity.ok(response);
        }

    }
}
