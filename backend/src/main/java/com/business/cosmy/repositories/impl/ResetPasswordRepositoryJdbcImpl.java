package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.autoconfigure.batch.BatchProperties.Jdbc;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.entity.ResetPassword;
import com.business.cosmy.repositories.jdbc.ResetPasswordRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class ResetPasswordRepositoryJdbcImpl implements ResetPasswordRepositoryJdbc {

    @Autowired
    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public ResetPasswordRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<ResetPassword> findValidCode(String email, String code) {
        String queryStr = "SELECT * FROM TEMP_RESET_PASSWORD WHERE EMAIL = ? AND RANDOM_CODE = ? AND EXPIRED_DATE >= GETDATE() ";
        List<ResetPassword> pwd = new ArrayList<>();
        try {
            pwd = jdbcTemplate.query(queryStr,
                    new BeanPropertyRowMapper<ResetPassword>(ResetPassword.class),
                    new Object[] {
                            email,
                            code
                    });
        } catch (DataAccessException e) {
            System.out.println(e);
        }
        return pwd;
    }
}
