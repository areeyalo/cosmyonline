package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SingleColumnRowMapper;
import org.springframework.stereotype.Repository;

import com.business.cosmy.entity.Contracts;
import com.business.cosmy.entity.DiscountRate;
import com.business.cosmy.exception.DatabaseException;
import com.business.cosmy.repositories.jdbc.DiscountRateRepository;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class DiscountRateRepositoryImpl implements DiscountRateRepository {
	
    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public DiscountRateRepositoryImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }
    @Override
    public List<DiscountRate> getCurrentDiscountRatebyContractId(Integer contractId) {
        List<DiscountRate> response = new ArrayList<>();
        try {
            String queryStr = """
                   SELECT * FROM CM_MAS_DISCOUNTRATES 
                        WHERE CONTRACT_ID = ?
                        AND ACTIVE = 1
                        AND DISC_MIN_ITEM_QTY <= (SELECT SUM(TOTAL_QTY) + 1
                        FROM CM_TOTAL_DISCOUNTED
                        WHERE CONTRACT_ID = ?)

                        AND (SELECT SUM(TOTAL_QTY) + 1
                        FROM CM_TOTAL_DISCOUNTED
                        WHERE CONTRACT_ID = ?) <= DISC_MAX_ITEM_QTY
                    """;
            Object[] objParam = new Object[] { contractId,contractId, contractId };
            response = jdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(DiscountRate.class), objParam);

        } catch (DataAccessException e) {
            throw new DatabaseException("Database failed to fetch discount rate data", e);
        }
        return response;
    }

    @Override
    public Integer getMaxItemQtybyContractId(Integer contractId) {
        Integer response = 0;
        try {
            String queryStr = """
                    SELECT MAX(DISC_MAX_ITEM_QTY) 
                    FROM CM_MAS_DISCOUNTRATES 
                    WHERE CONTRACT_ID = ?
                    """;
            response = jdbcTemplate.queryForObject(queryStr, Integer.class, contractId);
        } catch (DataAccessException e) {
            throw new DatabaseException("Database failed to fetch discount rate data", e);
        }
        return response;

    }

}
