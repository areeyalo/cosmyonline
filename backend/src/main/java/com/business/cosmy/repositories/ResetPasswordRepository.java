package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ResetPassword;

import jakarta.transaction.Transactional;

public interface ResetPasswordRepository extends JpaRepository<ResetPassword, Integer> {

    @Transactional
    default ResetPassword insertResetPasswordData(ResetPassword entity) {
        return save(entity);
    }

    //ResetPassword findValidCode(String email, String code);

}
