package com.business.cosmy.controller;

import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.ResetPasswordDTO;
import com.business.cosmy.dto.ResetPasswordDataDTO;
import com.business.cosmy.entity.ResetPassword;
import com.business.cosmy.exception.CustomException;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.services.AuthenService;
import com.business.cosmy.services.EmailService;
import com.business.cosmy.services.HashingService;
import com.business.cosmy.services.ResetPasswordService;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/email")
public class EmailController {

    @Autowired
    private EmailService emailService;

    @Autowired
    private ResetPasswordService resetPasswordService;

    @Autowired
    private AuthenService authenService;

    @Autowired
    HashingService hashingService;

    @PostMapping("/forgotpassword")
    public ResponseEntity<String> sendForgotPassword(@RequestBody ResetPasswordDTO fPasswordDTO)
            throws ResourceNotFoundException, CustomException {
        String result = emailService.checkForgotPassword(fPasswordDTO.getEmail());
        if (!result.equals(null)) {
            return ResponseEntity.ok(result);
        }
        throw new CustomException("Failed to Send Email");
    }

    @PostMapping("/checkcode")
    public ResponseEntity<?> checkCodeForResetPassword(@RequestBody ResetPasswordDTO check)
            throws ResourceNotFoundException, CustomException {
        List<ResetPassword> results = resetPasswordService.checkValidCode(check.getEmail(), check.getCode());
        ResetPasswordDataDTO pwd = new ResetPasswordDataDTO();
        if (results.size() > 0) {
            ResetPassword result = results.get(0);
            pwd.setEmail(result.getEmail());
            pwd.setCode(result.getRandomCode());
        }
        return ResponseEntity.ok(pwd);
    }

    @PutMapping("/resetpassword")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordDTO resetpwd)
            throws ResourceNotFoundException, CustomException {
        String email = resetpwd.getEmail().toString().trim();
        String password = resetpwd.getPassword().toString().trim();
        String passwordHash = hashingService.HashStringToSHA256(password);
        // update password
        String result = authenService.updatePassword(email, passwordHash);
        if (result.equals("success"))
            return ResponseEntity.ok(result);
        throw new CustomException("Failed to update password.");
    }
}
