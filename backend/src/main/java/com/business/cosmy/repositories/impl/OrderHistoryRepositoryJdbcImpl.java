package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.entity.OrderHistory;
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
    public List<OrderHistory> findByCustomerId(String cust_id) { // เปลี่ยนชื่อเมธอดให้ตรงกัน
        String queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, prod.PRODUCT_NAME AS productName, D.REQ_QTY AS reqQty, cz.PRICE AS price " +
                "FROM CMY_DEMAND_ORDER_H H " +
                "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
                "WHERE CUST_ID = ?";

        List<OrderHistory> orderHistoryList = new ArrayList<>();

        try {
            orderHistoryList = jdbcTemplate.query(queryStr,
                    new BeanPropertyRowMapper<>(OrderHistory.class),  // แก้ตรงนี้ไป
                    cust_id);
        } catch (DataAccessException e) {
            System.out.println(e);
        }
        return orderHistoryList;
    }
}



// package com.business.cosmy.repositories.impl;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.boot.autoconfigure.batch.BatchProperties.Jdbc;
// import org.springframework.dao.DataAccessException;
// import org.springframework.jdbc.core.BeanPropertyRowMapper;
// import org.springframework.jdbc.core.JdbcTemplate;
// import org.springframework.stereotype.Repository;

// import com.business.cosmy.entity.OrderHistory;
// import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

// import jakarta.transaction.Transactional;

// @Transactional
// @Repository

// public class OrderHistoryRepositoryJdbcImpl implements OrderHistoryRepositoryJdbc {

//     @Autowired
//     private final JdbcTemplate jdbcTemplate;  

//     @Autowired
//     public OrderHistoryRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
//         this.jdbcTemplate = jdbcTemplate;
//     }

//     @Override
//     public List<OrderHistory> findCustomerId(String CUST_ID) {
//         String queryStr =   "SELECT H.ORDER_NO, H.CREATED_DATE, prod.PRODUCT_NAME  ,D.REQ_QTY , cz.PRICE "
//                 + " FROM CMY_DEMAND_ORDER_H H "
//                 + " INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO  = H.ORDER_NO "
//                 + " INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE "
//                 + " INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE "
//                 + " WHERE CUST_ID = ? ";
                            
                           
//         List<OrderHistory> OrderHistory = new ArrayList<>();

//         try {                                               
//             OrderHistory = jdbcTemplate.query(queryStr,
//                     new BeanPropertyRowMapper<OrderHistory>(OrderHistory.class),  
//                     new Object[] {
//                             CUST_ID
//                     });
//         } catch (DataAccessException e) {
//             System.out.println(e);
//         }
//         return OrderHistory;
//     }
    
// }
