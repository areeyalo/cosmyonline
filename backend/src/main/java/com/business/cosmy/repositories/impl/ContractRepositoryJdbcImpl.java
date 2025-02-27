package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.entity.Contracts;
import com.business.cosmy.exception.DatabaseException;
import com.business.cosmy.repositories.jdbc.ContractRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class ContractRepositoryJdbcImpl implements ContractRepositoryJdbc {

    private final JdbcTemplate primaryJdbcTemplate;

    @Autowired
    public ContractRepositoryJdbcImpl(@Qualifier("primaryJdbcTemplate") JdbcTemplate jdbcTemplate) {
        this.primaryJdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<Contracts> findContractsByCompanyId(Integer companyId) {
        List<Contracts> response = new ArrayList<>();
        try {
            String queryStr = """
                    SELECT CONTRACT_ID, POSTPONE_FLAG
                    , CONVERT(VARCHAR, CONTRACT_START, 103) AS CONTRACT_START
                    , CONVERT(VARCHAR, CONTRACT_END, 103) AS CONTRACT_END
                    FROM CM_MAS_CONTRACTS WHERE COMPANY_ID = ?
                    AND CONTRACT_START <= GETDATE() AND GETDATE() <= CONTRACT_END
                    """;
            Object[] objParam = new Object[] { companyId };
            response = primaryJdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(Contracts.class), objParam);

        } catch (DataAccessException e) {
            throw new DatabaseException("Database failed to fetch contracts data", e);
        }
        return response;
    }

}
