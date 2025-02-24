package com.business.cosmy.repositories.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.exception.DatabaseException;
import com.business.cosmy.repositories.jdbc.TotalOrderDiscountedRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class TotalOrderDiscountedRepositoryJdbcImpl implements TotalOrderDiscountedRepositoryJdbc {
	
    private final JdbcTemplate primaryJdbcTemplate;

    @Autowired
    public TotalOrderDiscountedRepositoryJdbcImpl(@Qualifier("primaryJdbcTemplate") JdbcTemplate jdbcTemplate) {
        this.primaryJdbcTemplate = jdbcTemplate;
    }

    @Override
    public Integer getTotalItemByContractId(Integer contractId) {
        Integer response = 0;
        try {
            String queryStr = """
                    SELECT SUM(TOTAL_QTY)
                    FROM CM_TOTAL_DISCOUNTED
                    WHERE CONTRACT_ID = ?
                    """;
            response = primaryJdbcTemplate.queryForObject(queryStr, Integer.class, contractId);
        } catch (DataAccessException e) {
            throw new DatabaseException("Database failed to fetch data", e);
        }
        return response;

    }

}
