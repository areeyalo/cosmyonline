//ใส่ role แล้วแบบล่าสุด
package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SingleColumnRowMapper;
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
        // First, fetch the role of the customer_id
        String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String role = "";

        try {
            role = jdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
        } catch (DataAccessException e) {
            System.out.println(e);
        }

        String queryStr;
        if ("Administrator".equals(role)) {
            // If the role is Administrator, retrieve all records
            queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                    "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
                    "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
                    "SUM(D.REQ_QTY) AS totalQTY, " +
                    "H.STEP_ID AS stepId " +
                    "FROM CMY_DEMAND_ORDER_H H " +
                    "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                    "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                    "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE_SAP = D.SIZE " +
                    "GROUP BY H.ORDER_NO, H.CREATED_DATE, H.STEP_ID " +
                    "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
        } else if ("Moderator".equals(role)) {
            // If the role is Moderator, retrieve all records
            queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                    "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
                    "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
                    "SUM(D.REQ_QTY) AS totalQTY, " +
                    "H.STEP_ID AS stepId " +
                    "FROM CMY_DEMAND_ORDER_H H " +
                    "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                    "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                    "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE_SAP = D.SIZE " +
                    "GROUP BY H.ORDER_NO, H.CREATED_DATE, H.STEP_ID " +
                    "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
        } else if ("Member".equals(role)) {
            // If the role is Member, retrieve only records for the specific customer_id
            queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                    "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
                    "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
                    "SUM(D.REQ_QTY) AS totalQTY, " +
                    "H.STEP_ID AS stepId " +
                    "FROM CMY_DEMAND_ORDER_H H " +
                    "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                    "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                    "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE_SAP = D.SIZE " +
                    "WHERE H.CUSTOMER_ID = ? " +
                    "GROUP BY H.ORDER_NO, H.CREATED_DATE, H.STEP_ID " +
                    "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
        } else {
            // Handle case where role is not found or unknown role
            return new ArrayList<>();
        }

        List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();
        try {
            if ("Member".equals(role)) {
                orderHistoryList = jdbcTemplate.query(queryStr,
                        new BeanPropertyRowMapper<>(OrderHistoryDTO.class),
                        cust_id);
            } else {
                orderHistoryList = jdbcTemplate.query(queryStr,
                        new BeanPropertyRowMapper<>(OrderHistoryDTO.class));
            }
        } catch (DataAccessException e) {
            System.out.println(e);
        }

        return orderHistoryList;
    }
}




// //อันนี้ใส่ role แล้วแบบเดิม
// package com.business.cosmy.repositories.impl;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.dao.DataAccessException;
// import org.springframework.jdbc.core.BeanPropertyRowMapper;
// import org.springframework.jdbc.core.JdbcTemplate;
// import org.springframework.stereotype.Repository;

// import com.business.cosmy.dto.OrderHistoryDTO;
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
//     //public List<OrderHistoryDTO> findByCustomerId(String role) 
//     public List<OrderHistoryDTO> findByCustomerId(Integer cust_id) {
//         String queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
//                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
//                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
//                 "SUM(D.REQ_QTY) AS totalQTY " +
//                 "H.STEP_ID AS stepId, ct.ROLE, ct.CUSTOMER_ID " +
//                 "FROM CMY_DEMAND_ORDER_H H " +
//                 "INNER JOIN CM_MAS_CUSTOMERS ct ON ct.CUSTOMER_ID = H.CUSTOMER_ID" +
//                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
//                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
//                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
//                 "WHERE ct.ROLE ='Member' AND ct.CUSTOMER = 6 " +
//                 "GROUP BY H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, ct.ROLE, ct.CUSTOMER_ID " +
//                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";

//         List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();

//         //ใช้ WHERE role = 'Moderator' กับ WHERE role = 'Member'
//         //เช็คว่า
//         //ถ้า role = 'Moderator' แสดงรายการทั้งหมด แต่ถ้า role = 'Member' แสดงแค่ของตนเอง
//         // try {
//         //     if (role == Moderator) {
//         //         queryStr += "WHERE role = 'Moderator'";
//         //     }
//         //     else if (role == Member) {
//         //         queryStr += "WHERE role 'Member'";
                
//         //     }
//         // } catch (DataAccessException e) {
//         //     System.out.println(e);
//         // }
//         // return orderHistoryList;

//         try {
//             orderHistoryList = jdbcTemplate.query(queryStr,
//                     new BeanPropertyRowMapper<>(OrderHistoryDTO.class),
//                     cust_id);
//         } catch (DataAccessException e) {
//             System.out.println(e);
//         }

//         return orderHistoryList;
//     }
// }




// // หลักคืออันนี้
// package com.business.cosmy.repositories.impl;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.dao.DataAccessException;
// import org.springframework.jdbc.core.BeanPropertyRowMapper;
// import org.springframework.jdbc.core.JdbcTemplate;
// import org.springframework.stereotype.Repository;

// import com.business.cosmy.dto.OrderHistoryDTO;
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

//     //ต้องแก้ไขตรงนี้ให้เปลี่ยนตาม role (user_id, company_code)
//     @Override
//     //public List<OrderHistoryDTO> findByCustomerId(String role) 
//     public List<OrderHistoryDTO> findByCustomerId(Integer cust_id) {
//         String queryStr = "SELECT H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
//                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
//                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
//                 "H.STEP_ID AS stepId, " +
//                 "SUM(D.REQ_QTY) AS totalQTY " +
//                 "FROM CMY_DEMAND_ORDER_H H " +
//                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
//                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
//                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
//                 "WHERE H.CUSTOMER_ID = ? AND H.STATUS_ID = 'A' " +
//                 "GROUP BY H.ORDER_NO, H.CREATED_DATE, H.STEP_ID " +
//                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC ";

//                 //ใช้ company_code

//         List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();

//         //ใช้ WHERE role = 'Moderator' กับ WHERE role = 'Member'
//         //ถ้า role = 'Moderator' แสดงรายการทั้งหมด แต่ถ้า role = 'Member' แสดงแค่ของตนเอง
//         // try {
//         //     if (role == Moderator) {
//         //         queryStr += "WHERE role = 'Moderator'";
//         //     }
//         //     else if (role == Member) {
//         //         queryStr += "WHERE role 'Member'";
                
//         //     }
//         // } catch (DataAccessException e) {
//         //     System.out.println(e);
//         // }
//         // return orderHistoryList;

//         try {
//             orderHistoryList = jdbcTemplate.query(queryStr,
//                     new BeanPropertyRowMapper<>(OrderHistoryDTO.class),
//                     cust_id);
//         } catch (DataAccessException e) {
//             System.out.println(e);
//         }

//         return orderHistoryList;
//     }
// }



