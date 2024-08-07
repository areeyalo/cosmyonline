package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class OrderHistoryRepositoryJdbcImpl implements OrderHistoryRepositoryJdbc {

    @Autowired
    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public OrderHistoryRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<OrderHistoryDTO> findByCustomerId(Integer cust_id) {
        String queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                "prod.PRODUCT_NAME AS productName, " +
                "D.REQ_QTY AS reqQty, " +
                "cz.PRICE AS price, " +
                "(D.REQ_QTY * cz.PRICE) AS amount,  " + // Add calculation for amount
                "H.STEP_ID AS stepId " + 
                "FROM CMY_DEMAND_ORDER_H H " +
                "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
                "WHERE H.CUSTOMER_ID = ? AND H.STATUS_ID = 'A' " +
                
                
                
                
                "GROUP BY H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, prod.PRODUCT_NAME, D.REQ_QTY, cz.PRICE " +
                "ORDER BY H.ORDER_NO";


        List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();

        try {
            orderHistoryList = jdbcTemplate.query(queryStr,
                    new BeanPropertyRowMapper<>(OrderHistoryDTO.class),
                    cust_id);
        } catch (DataAccessException e) {
            System.out.println(e);
        }
        return orderHistoryList;
    }
}
