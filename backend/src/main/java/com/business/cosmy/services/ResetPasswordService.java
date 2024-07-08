package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.ResetPassword;
import com.business.cosmy.repositories.ResetPasswordRepository;
import com.business.cosmy.repositories.impl.ResetPasswordRepositoryJdbcImpl;

@Service
public class ResetPasswordService {

    @Autowired
    private ResetPasswordRepository resetPasswordRepository;

    @Autowired
    private ResetPasswordRepositoryJdbcImpl resetPasswordRepositoryJdbcImpl;

    public void insertResetPasswordData(ResetPassword resetPassword) {
        resetPasswordRepository.insertResetPasswordData(resetPassword);
    }

    public List<ResetPassword> checkValidCode(String email, String code) {
        return resetPasswordRepositoryJdbcImpl.findValidCode(email, code);
    }

}
