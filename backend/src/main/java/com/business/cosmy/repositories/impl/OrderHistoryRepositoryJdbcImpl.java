package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;


import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SingleColumnRowMapper;
import org.springframework.stereotype.Repository;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

import jakarta.transaction.Transactional;

import java.util.Collections;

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
    public Page<OrderHistoryDTO> findByCustomerId(Pageable pageable, String search, Integer cust_id, Integer companyId, String startDate, String endDate) {

        String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String customerCompanyIdQuery = "SELECT COMPANY_ID FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String parentCompanyQuery = "SELECT COMPANY_ID FROM CM_MAS_COMPANY WHERE PARENT_COMPANY = ?";
        String role = "";
        String customerCompanyId = "";
    
        
        List<String> parentCompanyList = new ArrayList<>();

        try {
            role = jdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
            System.out.println("Role: " + role); // Debug log
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Role: " + e.getMessage());
        }

        try {
            customerCompanyId = jdbcTemplate.queryForObject(customerCompanyIdQuery,
                    new SingleColumnRowMapper<>(String.class), cust_id);
            System.out.println("Customer Company Id: " + customerCompanyId); // Debug log
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Customer Company Id: " + e.getMessage());
        }

        try {
            parentCompanyList = jdbcTemplate.query(parentCompanyQuery, new SingleColumnRowMapper<>(String.class),
                    customerCompanyId);
            System.out.println("Parent Company List: " + parentCompanyList); // Debug log
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Parent Company List: " + e.getMessage());
        }

       
        String queryStr ="SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, " +
                    "mc.COMPANY_NAME AS companyName, C.CUST_NAME AS custName, H.CREATED_DATE AS createdDate, " +
                    "SUM(D.REQ_QTY * cz.PRICE) AS amount, SUM(D.REQ_QTY) AS totalQTY, " +
                    "H.STEP_ID AS stepId, SG.STEP_ID_GROUP AS stepId_group, mc.PARENT_COMPANY, mc.CUSTOMER_SAP " +
                    "FROM CMY_DEMAND_ORDER_H H " +
                    "LEFT JOIN CM_MAS_STEP S ON S.STEP_ID = H.STEP_ID " + 
                    "LEFT JOIN CM_MAS_STEP_GROUP SG ON SG.STEP_ID_GROUP = S.STEP_ID_GROUP " +
                    "INNER JOIN CM_MAS_CUSTOMERS C ON C.CUSTOMER_ID = H.CUSTOMER_ID " +
                    "LEFT JOIN CM_MAS_COMPANY mc ON mc.COMPANY_ID = C.COMPANY_ID " +
                    "LEFT JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                    "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                    "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE ";
        List<Object> params = new ArrayList<>();

        if ("Administrator".equals(role)) {
            
        } else if ("Moderator".equals(role)) {
            // Generate a dynamic number of placeholders based on the size of parentCompanyList
            String inClause = String.join(",", Collections.nCopies(parentCompanyList.size(), "?"));
            queryStr += "WHERE (C.COMPANY_ID = ? OR C.COMPANY_ID IN (" + inClause + ")) " ;

            // Add companyId to params
            params.add(customerCompanyId);
            // Add each element of parentCompanyList as a separate parameter
            params.addAll(parentCompanyList);
            System.out.println("All company: " + params);
        
        } else if ("Member".equals(role)) {
            queryStr += "WHERE C.COMPANY_ID = ? " ;
            params.add(customerCompanyId);
            System.out.println("Company: " + params);
        } else {
           
            //return new ArrayList<>();
        }


        if (!queryStr.contains("WHERE ")) {
            queryStr += "WHERE ";
        } else {
            queryStr += "AND ";
        }
        queryStr += " (H.CREATED_DATE >= ? AND H.CREATED_DATE <= ? ) " ;
        params.add(startDate);
        params.add(endDate);

        
       

        if (search != null && !search.trim().isEmpty()) {
            if (!queryStr.contains("WHERE ")) {
                queryStr += "WHERE ";
            } else {
                queryStr += "AND ";
            }
            queryStr += "(C.CUST_NAME LIKE ? "
                    + "OR H.ORDER_NO LIKE ? "
                    + "OR mc.COMPANY_NAME LIKE ? ) ";
                    //+ "OR H.CREATED_DATE LIKE ? ) ";
            String searchPattern = "%" + search + "%";
            params.add(searchPattern);
            params.add(searchPattern);
            params.add(searchPattern);
            //params.add(searchPattern);
        
            System.out.println("Params search: " + params);
            //System.out.println("Query: " + queryStr);
        }

        
        // if (startDate != null) {
        //     if (!queryStr.contains("WHERE")) {
        //         queryStr += "WHERE";
        //     } else {
        //         queryStr += "AND";
        //     }
        //     queryStr += " H.CREATED_DATE >= ? ";
        //     params.add(startDate); // ค่าของ startDate ที่ส่งจาก Frontend
        // }
        
        // if (endDate != null) {
        //     if (!queryStr.contains("WHERE")) {
        //         queryStr += "WHERE";
        //     } else {
        //         queryStr += "AND";
        //     }
        //     queryStr += " H.CREATED_DATE <= ? ";
        //     params.add(endDate); // ค่าของ endDate ที่ส่งจาก Frontend
        // }
    
        String sortClause = pageable.getSort().isSorted() ? pageable.getSort().stream()
                .map(order -> {
                    switch (order.getProperty()) {
                        case "custName":
                            return "C.CUST_NAME " + order.getDirection().name();
                        case "orderNo":
                            return "H.ORDER_NO " + order.getDirection().name();
                        case "companyName":
                            return "mc.COMPANY_NAME " + order.getDirection().name();
                        case "createdDate":
                            return "H.CREATED_DATE" + order.getDirection().name();
                        default:
                            throw new IllegalArgumentException("Invalid sort field: " + order.getProperty());
                    }
                }).collect(Collectors.joining(", "))
                : "H.STEP_ID ASC ";
    
        queryStr += "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.CREATED_DATE, H.STEP_ID, C.CUST_NAME, mc.COMPANY_NAME, mc.PARENT_COMPANY, mc.CUSTOMER_SAP, C.ROLE, SG.STEP_ID_GROUP ";
                    
        //queryStr += "ORDER BY H.STEP_ID ASC, H.CREATED_DATE DESC ";
        
        queryStr += " ORDER BY " + sortClause + " OFFSET ? ROWS FETCH NEXT ? ROWS ONLY";
    
        params.add(pageable.getPageNumber() * pageable.getPageSize());
        params.add(pageable.getPageSize());
        System.out.println("Params search + Page No. + Page size: " +params);
        List<OrderHistoryDTO> historyList = new ArrayList<>();
        try {
            historyList = jdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(OrderHistoryDTO.class), params.toArray());
        } catch (DataAccessException e) {
            System.out.println(e);
        }


        //Count and search
        String sql = "SELECT COUNT(ORDER_NO) AS ORDER_COUNT FROM ( "
                + "SELECT DISTINCT H.ORDER_NO "
                + "FROM CMY_DEMAND_ORDER_H H "
                + "LEFT JOIN CM_MAS_STEP S ON S.STEP_ID = H.STEP_ID "
                + "LEFT JOIN CM_MAS_STEP_GROUP SG ON SG.STEP_ID_GROUP = S.STEP_ID_GROUP "
                + "INNER JOIN CM_MAS_CUSTOMERS C ON C.CUSTOMER_ID = H.CUSTOMER_ID "
                + "LEFT JOIN CM_MAS_COMPANY mc ON mc.COMPANY_ID = C.COMPANY_ID "
                + "LEFT JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO "
                + "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE "
                + "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE " ;

        List<Object> params2 = new ArrayList<>();

        if ("Administrator".equals(role)) {
    
        }else if ("Moderator".equals(role)) {
            // Generate a dynamic number of placeholders based on the size of parentCompanyList
            String inClause = String.join(",", Collections.nCopies(parentCompanyList.size(), "?"));
            sql += "WHERE (C.COMPANY_ID = ? OR C.COMPANY_ID IN (" + inClause + ")) ";
        
            params2.add(customerCompanyId);
            params2.addAll(parentCompanyList);
            System.out.println("All company of count and search: " + params2);
        } else if ("Member".equals(role)) {
            sql += "WHERE C.COMPANY_ID = ? " ;
               
            params2.add(customerCompanyId);
            System.out.println("Company of count and search: " + params2);
        } else {
            // return 0;
        }


        if (!sql.contains("WHERE ")) {
            sql += "WHERE ";
        } else {
            sql += "AND ";
        }
        sql += " (H.CREATED_DATE >= ? AND H.CREATED_DATE <= ?) " ;
        params2.add(startDate);
        params2.add(endDate);

        if (search != null && !search.trim().isEmpty()) {
            if (!sql.contains("WHERE ")) {
                sql += "WHERE ";
            } else {
                sql += "AND ";
            }
            sql += "(C.CUST_NAME LIKE ? "
                    + "OR H.ORDER_NO LIKE ? "
                    + "OR mc.COMPANY_NAME LIKE ? ) ";
                    // + "OR H.CREATED_DATE LIKE ? ) ";
            String searchPattern = "%" + search + "%";
            params2.add(searchPattern);
            params2.add(searchPattern);
            params2.add(searchPattern);
            //params2.add(searchPattern);
        }


        // if (startDate != null) {
        //     if (!queryStr.contains("WHERE")) {
        //         queryStr += "WHERE";
        //     } else {
        //         queryStr += "AND";
        //     }
        //     queryStr += " H.CREATED_DATE >= ? ";
        //     params.add(startDate); // ค่าของ startDate ที่ส่งจาก Frontend
        // }
        
        // if (endDate != null) {
        //     if (!queryStr.contains("WHERE")) {
        //         queryStr += "WHERE";
        //     } else {
        //         queryStr += "AND";
        //     }
        //     queryStr += " H.CREATED_DATE <= ? ";
        //     params.add(endDate); // ค่าของ endDate ที่ส่งจาก Frontend
        // }
    
    
        sql += "GROUP BY H.ORDER_NO "
                + ") AS A ";
                    
                int total =  jdbcTemplate.queryForObject(sql, Integer.class, params2.toArray());

        return new PageImpl<>(historyList, pageable, total);
    }
        


    public int getOrderCount(Integer cust_id, Integer companyId) {
        String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String customerCompanyIdQuery = "SELECT COMPANY_ID FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String parentCompanyQuery = "SELECT COMPANY_ID FROM CM_MAS_COMPANY WHERE PARENT_COMPANY = ?";
        String role = "";
        String customerCompanyId = "";

        List<String> parentCompanyList = new ArrayList<>();

        try {
            role = jdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
            System.out.println("Role: " + role); // Debug log
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Role: " + e.getMessage());
        }

        try {
            customerCompanyId = jdbcTemplate.queryForObject(customerCompanyIdQuery,
                    new SingleColumnRowMapper<>(String.class), cust_id);
            System.out.println("Customer Company Id: " + customerCompanyId); // Debug log
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Customer Company Id: " + e.getMessage());
        }

        try {
            parentCompanyList = jdbcTemplate.query(parentCompanyQuery, new SingleColumnRowMapper<>(String.class),
                    customerCompanyId);
            System.out.println("Parent Company List: " + parentCompanyList); // Debug log
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Parent Company List: " + e.getMessage());
        }

        String sql = "SELECT COUNT(ORDER_NO) AS ORDER_COUNT FROM ( "
                + "SELECT DISTINCT H.ORDER_NO "
                + "FROM CMY_DEMAND_ORDER_H H "
                + "LEFT JOIN CM_MAS_STEP S ON S.STEP_ID = H.STEP_ID "
                + "LEFT JOIN CM_MAS_STEP_GROUP SG ON SG.STEP_ID_GROUP = S.STEP_ID_GROUP "
                + "INNER JOIN CM_MAS_CUSTOMERS C ON C.CUSTOMER_ID = H.CUSTOMER_ID "
                + "LEFT JOIN CM_MAS_COMPANY mc ON mc.COMPANY_ID = C.COMPANY_ID "
                + "LEFT JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO "
                + "INNER JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE "
                + "INNER JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE ";

        List<Object> params = new ArrayList<>();

        if ("Administrator".equals(role)) {
            
        } else if ("Moderator".equals(role)) {
            String inClause = String.join(",", Collections.nCopies(parentCompanyList.size(), "?"));
            sql += "WHERE C.COMPANY_ID = ? OR C.COMPANY_ID IN (" + inClause + ") ";
            params.add(customerCompanyId);
            params.addAll(parentCompanyList);

        } else if ("Member".equals(role)) {
            sql += "WHERE C.COMPANY_ID = ? ";
            params.add(customerCompanyId);

        } else {
            return 0;
        }

        sql += "GROUP BY H.ORDER_NO "
                    + ") AS A ";

        int orderCount = 0;
        try {
            orderCount = jdbcTemplate.queryForObject(sql, Integer.class, params.toArray());
        } catch (DataAccessException e) {
            System.out.println(e);
        }

        return orderCount;

    }
}
