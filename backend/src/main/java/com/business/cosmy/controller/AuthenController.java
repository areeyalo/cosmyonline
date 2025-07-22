package com.business.cosmy.controller;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.LoginDTO;
import com.business.cosmy.entity.Customers;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.responses.JwtResponse;
import com.business.cosmy.services.AuthenService;
import com.business.cosmy.services.HashingService;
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
    JwtUtil jwtUtil;

    @PostMapping("/signin")
    public ResponseEntity<?> authen(@RequestBody LoginDTO login)
    throws ResourceNotFoundException {
        String username = login.getUsername().trim();
        String password = login.getPassword().trim();
        String passwordHash = hashingService.HashStringToSHA256(password);
        System.out.println("Password Hash:" + passwordHash);

        Optional<Customers> users = authenService.findUserAuthen(username);
        System.out.println("authen: " + users);
        if (users.isEmpty()) {
            throw new ResourceNotFoundException("User Not Found", HttpStatus.NO_CONTENT);
        } else {
            Customers user = users.get();
            String passwordDb = user.getPassword().trim();
            if (passwordHash.equals(passwordDb)) // validate
            {
                String jwt2 = jwtUtil.generateJwtTokenMember(user);
                JwtResponse response = new JwtResponse(jwt2, username, user.getEmail(), user.getCompanyId(),
                        user.getId(), user.getRole());
                return ResponseEntity.ok(response);
            } else {
                JwtResponse response = new JwtResponse("", username, "", 0, 0, "");
                return ResponseEntity.ok(response);
            }
        }

    }

}
