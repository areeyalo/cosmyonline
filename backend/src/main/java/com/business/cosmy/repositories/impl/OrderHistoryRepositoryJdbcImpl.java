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
public List<OrderHistoryDTO> findByCustomerId(Integer cust_id, String companyCode) {

    String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
    String customerCompanyCodeQuery = "SELECT COMPANY_CODE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
    String customerCompanyCodeMemberQuery = "SELECT COMPANY_CODE_MEMBER FROM CM_MAS_CUSTOMER_PROFILES WHERE CUST_ID = ?";
    String role = "";
    String customerCompanyCode = "";
    String customerCompanyCodeMember = "";

    try {
        role = jdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
        System.out.println("Role: " + role); // Debug log
    } catch (DataAccessException e) {
        System.out.println("Failed to fetch Role: " + e.getMessage());
    }
    
    try {
        customerCompanyCode = jdbcTemplate.queryForObject(customerCompanyCodeQuery, new SingleColumnRowMapper<>(String.class), cust_id);
        System.out.println("Customer Company Code: " + customerCompanyCode); // Debug log
    } catch (DataAccessException e) {
        System.out.println("Failed to fetch Customer Company Code: " + e.getMessage());
    }
    
    try {
        customerCompanyCodeMember = jdbcTemplate.queryForObject(customerCompanyCodeMemberQuery, new SingleColumnRowMapper<>(String.class), cust_id);
        System.out.println("Customer Company Code Member: " + customerCompanyCodeMember); // Debug log
    } catch (DataAccessException e) {
        System.out.println("Failed to fetch Customer Company Code Member: " + e.getMessage());
    }

    String queryStr;
    List<Object> params = new ArrayList<>();

    if ("Administrator".equals(role)) {
        // If the role is Administrator, retrieve all records (no companyCode restriction)
        queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
                "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
                "SUM(D.REQ_QTY) AS totalQTY, " +
                "H.STEP_ID AS stepId, " +
                "mc.COMPANY_NAME AS companyName, " +
                "cp.CUST_NAME_EN AS custNameEn " +
                "FROM CMY_DEMAND_ORDER_H H " +
                "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
                "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
                "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
                "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
                "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
    } else if ("Moderator".equals(role)) {
        // If the role is Moderator, retrieve records for the same companyCode
        queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
                "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
                "SUM(D.REQ_QTY) AS totalQTY, " +
                "H.STEP_ID AS stepId, " +
                "mc.COMPANY_NAME AS companyName, " +
                "cp.CUST_NAME_EN AS custNameEn " +
                "FROM CMY_DEMAND_ORDER_H H " +
                "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
                "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
                "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
                "WHERE cp.COMPANY_CODE = ? " +
                "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
                "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
        params.add(customerCompanyCode);
    } else if ("Member".equals(role)) {
        // If the role is Member, retrieve only records for the specific customer_id
        queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
                "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
                "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
                "SUM(D.REQ_QTY) AS totalQTY, " +
                "H.STEP_ID AS stepId, " +
                "mc.COMPANY_NAME AS companyName, " +
                "cp.CUST_NAME_EN AS custNameEn " +
                "FROM CMY_DEMAND_ORDER_H H " +
                "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
                "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
                "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
                "WHERE cp.COMPANY_CODE_MEMBER = ? " +
                "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
                "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
        //params.add(cust_id);
        params.add(customerCompanyCodeMember);
        
    } else {
        // Handle case where role is not found or unknown role
        return new ArrayList<>();
    }

    List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();
    try {
        orderHistoryList = jdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(OrderHistoryDTO.class), params.toArray());
    } catch (DataAccessException e) {
        System.out.println(e);
    }

    return orderHistoryList;
}
}

// //ใส่ role แล้วแบบล่าสุด
// package com.business.cosmy.repositories.impl;

// import java.util.ArrayList;
// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.dao.DataAccessException;
// import org.springframework.jdbc.core.BeanPropertyRowMapper;
// import org.springframework.jdbc.core.JdbcTemplate;
// import org.springframework.jdbc.core.SingleColumnRowMapper;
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
// public List<OrderHistoryDTO> findByCustomerId(Integer cust_id, String companyCode) {
//     // First, fetch the role and companyCode of the customer_id
//     String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
//     String customerCompanyCodeQuery = "SELECT COMPANY_CODE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
//     String role = "";
//     String customerCompanyCode = "";

//     try {
//         role = jdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
//         System.out.println("Role: " + role); // Debug log
//         customerCompanyCode = jdbcTemplate.queryForObject(customerCompanyCodeQuery, new SingleColumnRowMapper<>(String.class), cust_id);
//         System.out.println("Company code: " + customerCompanyCode); // Debug log
//     } catch (DataAccessException e) {
//         System.out.println(e);
//     }

//     String queryStr;
//     List<Object> params = new ArrayList<>();

//     if ("Administrator".equals(role)) {
//         // If the role is Administrator, retrieve all records (no companyCode restriction)
//         queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
//                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
//                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
//                 "SUM(D.REQ_QTY) AS totalQTY, " +
//                 "H.STEP_ID AS stepId, " +
//                 "mc.COMPANY_NAME AS companyName, " +
//                 "cp.CUST_NAME_EN AS custNameEn " +
//                 "FROM CMY_DEMAND_ORDER_H H " +
//                 "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
//                 "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
//                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
//                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
//                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
//                 "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
//                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
//     } else if ("Moderator".equals(role)) {
//         // If the role is Moderator, retrieve records for the same companyCode
//         queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
//                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
//                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
//                 "SUM(D.REQ_QTY) AS totalQTY, " +
//                 "H.STEP_ID AS stepId, " +
//                 "mc.COMPANY_NAME AS companyName, " +
//                 "cp.CUST_NAME_EN AS custNameEn " +
//                 "FROM CMY_DEMAND_ORDER_H H " +
//                 "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
//                 "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
//                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
//                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
//                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
//                 "WHERE cp.COMPANY_CODE = ? " +
//                 "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
//                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
//         params.add(customerCompanyCode);
//     } else if ("Member".equals(role)) {
//         // If the role is Member, retrieve only records for the specific customer_id
//         queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
//                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
//                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
//                 "SUM(D.REQ_QTY) AS totalQTY, " +
//                 "H.STEP_ID AS stepId, " +
//                 "mc.COMPANY_NAME AS companyName, " +
//                 "cp.CUST_NAME_EN AS custNameEn " +
//                 "FROM CMY_DEMAND_ORDER_H H " +
//                 "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
//                 "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
//                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
//                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
//                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
//                 "WHERE H.CUSTOMER_ID = ? AND cp.COMPANY_CODE = ? " +
//                 "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
//                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
//         params.add(cust_id);
//         params.add(customerCompanyCode);
//     } else {
//         // Handle case where role is not found or unknown role
//         return new ArrayList<>();
//     }

//     List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();
//     try {
//         orderHistoryList = jdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(OrderHistoryDTO.class), params.toArray());
//     } catch (DataAccessException e) {
//         System.out.println(e);
//     }

//     return orderHistoryList;
// }
// }



// // //ใส่ role แล้วแบบล่าสุดที่ใส่ company name and User name
// // package com.business.cosmy.repositories.impl;

// // import java.util.ArrayList;
// // import java.util.List;

// // import org.springframework.beans.factory.annotation.Autowired;
// // import org.springframework.dao.DataAccessException;
// // import org.springframework.jdbc.core.BeanPropertyRowMapper;
// // import org.springframework.jdbc.core.JdbcTemplate;
// // import org.springframework.jdbc.core.SingleColumnRowMapper;
// // import org.springframework.stereotype.Repository;

// // import com.business.cosmy.dto.OrderHistoryDTO;
// // import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

// // import jakarta.transaction.Transactional;

// // @Transactional
// // @Repository
// // public class OrderHistoryRepositoryJdbcImpl implements OrderHistoryRepositoryJdbc {

// //     @Autowired
// //     private final JdbcTemplate jdbcTemplate;

// //     @Autowired
// //     public OrderHistoryRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
// //         this.jdbcTemplate = jdbcTemplate;
// //     }

// //     @Override
// // public List<OrderHistoryDTO> findByCustomerId(Integer cust_id, String companyCode) {
// //     // First, fetch the role and companyCode of the customer_id
// //     String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
// //     String customerCompanyCodeQuery = "SELECT COMPANY_CODE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
// //     String role = "";
// //     String customerCompanyCode = "";

// //     try {
// //         role = jdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
// //         customerCompanyCode = jdbcTemplate.queryForObject(customerCompanyCodeQuery, new SingleColumnRowMapper<>(String.class), cust_id);
// //     } catch (DataAccessException e) {
// //         System.out.println(e);
// //     }

// //     String queryStr;
// //     List<Object> params = new ArrayList<>();

// //     if ("Administrator".equals(role)) {
// //         // If the role is Administrator, retrieve all records (no companyCode restriction)
// //         queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
// //                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
// //                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
// //                 "SUM(D.REQ_QTY) AS totalQTY, " +
// //                 "H.STEP_ID AS stepId, " +
// //                 "mc.COMPANY_NAME AS companyName, " +
// //                 "cp.CUST_NAME_EN AS custNameEn " +
// //                 "FROM CMY_DEMAND_ORDER_H H " +
// //                 "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
// //                 "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
// //                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
// //                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
// //                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
// //                 "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
// //                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
// //     } else if ("Moderator".equals(role)) {
// //         // If the role is Moderator, retrieve records for the same companyCode
// //         queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
// //                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
// //                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
// //                 "SUM(D.REQ_QTY) AS totalQTY, " +
// //                 "H.STEP_ID AS stepId, " +
// //                 "mc.COMPANY_NAME AS companyName, " +
// //                 "cp.CUST_NAME_EN AS custNameEn " +
// //                 "FROM CMY_DEMAND_ORDER_H H " +
// //                 "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
// //                 "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
// //                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
// //                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
// //                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
// //                 "WHERE H.COMPANY_CODE = ? " +
// //                 "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
// //                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
// //         params.add(customerCompanyCode);
// //     } else if ("Member".equals(role)) {
// //         // If the role is Member, retrieve only records for the specific customer_id
// //         queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, H.CREATED_DATE AS createdDate, " +
// //                 "STRING_AGG(prod.PRODUCT_NAME, ', ') AS productName, " +
// //                 "SUM(D.REQ_QTY * cz.PRICE) AS amount, " +  // Sum of amount
// //                 "SUM(D.REQ_QTY) AS totalQTY, " +
// //                 "H.STEP_ID AS stepId, " +
// //                 "mc.COMPANY_NAME AS companyName, " +
// //                 "cp.CUST_NAME_EN AS custNameEn " +
// //                 "FROM CMY_DEMAND_ORDER_H H " +
// //                 "INNER JOIN CM_MAS_CUSTOMER_PROFILES cp ON cp.CUST_ID = H.CUSTOMER_ID " +
// //                 "INNER JOIN CM_MAS_COMPANY mc ON mc.COMPANY_CODE = cp.COMPANY_CODE_MEMBER " +
// //                 "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
// //                 "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
// //                 "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " +
// //                 "WHERE H.CUSTOMER_ID = ? AND H.COMPANY_CODE = ? " +
// //                 "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, mc.COMPANY_NAME, cp.CUST_NAME_EN " +
// //                 "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC";
// //         params.add(cust_id);
// //         params.add(customerCompanyCode);
// //     } else {
// //         // Handle case where role is not found or unknown role
// //         return new ArrayList<>();
// //     }

// //     List<OrderHistoryDTO> orderHistoryList = new ArrayList<>();
// //     try {
// //         orderHistoryList = jdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(OrderHistoryDTO.class), params.toArray());
// //     } catch (DataAccessException e) {
// //         System.out.println(e);
// //     }

// //     return orderHistoryList;
// // }
// // }