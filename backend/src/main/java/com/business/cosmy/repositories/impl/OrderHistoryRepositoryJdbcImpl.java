package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.SingleColumnRowMapper;
import org.springframework.stereotype.Repository;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.dto.StepIdGroupDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

import jakarta.transaction.Transactional;

import java.util.Collections;

@Transactional
@Repository
public class OrderHistoryRepositoryJdbcImpl implements OrderHistoryRepositoryJdbc {

    private final JdbcTemplate primaryJdbcTemplate;

    @Autowired
    public OrderHistoryRepositoryJdbcImpl(@Qualifier("primaryJdbcTemplate") JdbcTemplate jdbcTemplate) {
        this.primaryJdbcTemplate = jdbcTemplate;
    }

    @Override
    public Page<OrderHistoryDTO> findByCustomerId(Pageable pageable, String search, Integer cust_id, Integer companyId,
            String startDate, String endDate, Integer filterId_group) {

        String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String customerCompanyIdQuery = "SELECT COMPANY_ID FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String parentCompanyQuery = "SELECT COMPANY_ID FROM CM_MAS_COMPANY WHERE PARENT_COMPANY = ?";
        String role = "";
        String customerCompanyId = "";

        List<String> parentCompanyList = new ArrayList<>();

        try {
            role = primaryJdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Role: " + e.getMessage());
        }

        try {
            customerCompanyId = primaryJdbcTemplate.queryForObject(customerCompanyIdQuery,
                    new SingleColumnRowMapper<>(String.class), cust_id);
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Customer Company Id: " + e.getMessage());
        }

        try {
            parentCompanyList = primaryJdbcTemplate.query(parentCompanyQuery, new SingleColumnRowMapper<>(String.class),
                    customerCompanyId);
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Parent Company List: " + e.getMessage());
        }

        String queryStr = "SELECT H.CUSTOMER_ID AS custId, H.ORDER_NO AS orderNo, " +
                "mc.COMPANY_NAME AS companyName, C.CUST_NAME AS custName, H.ORDER_DATE AS orderDate, " +
                "H.TOTAL_ORDER_AMT_INCVAT AS amount, SUM(D.REQ_QTY) AS totalQTY, " +
                "H.STEP_ID AS stepId,  CASE WHEN H.STEP_ID > 20 AND H.STEP_ID < 50 THEN 20 ELSE H.STEP_ID END AS display_step_id, "
                + "SG.STEP_ID_GROUP AS stepId_group, mc.PARENT_COMPANY, mc.CUSTOMER_SAP, SG.STEP_ID_GROUP_NAME AS stepId_group_name, SG.SHOW_STEP_ID_GROUP AS show_stepId_group " +
                "FROM CMY_DEMAND_ORDER_H H " +
                "LEFT JOIN CM_MAS_STEP S ON S.STEP_ID = CASE WHEN H.STEP_ID > 20 AND H.STEP_ID < 50 THEN 20 ELSE H.STEP_ID END " +
                "LEFT JOIN CM_MAS_STEP_GROUP SG ON SG.STEP_ID_GROUP = S.STEP_ID_GROUP AND SG.SHOW_STEP_ID_GROUP = '1' " +
                "LEFT JOIN CM_MAS_CUSTOMERS C ON C.CUSTOMER_ID = H.CUSTOMER_ID " +
                "LEFT JOIN CM_MAS_COMPANY mc ON mc.COMPANY_ID = C.COMPANY_ID " +
                "INNER JOIN CMY_DEMAND_ORDER_D D ON D.ORDER_NO = H.ORDER_NO " +
                "LEFT JOIN CM_MAS_PRODUCTS prod ON prod.PRODUCT_NAME = D.STYLE " +
                "LEFT JOIN CM_MAS_CUP_SIZES cz ON cz.PRODUCT_ID = prod.PRODUCT_ID AND cz.CUP = D.CUP AND cz.SIZE = D.SIZE ";
        List<Object> params = new ArrayList<>();

        if ("Administrator".equals(role)) {

        } else if ("Moderator".equals(role)) {
            if (parentCompanyList == null || parentCompanyList.isEmpty()) {
                queryStr += "WHERE C.COMPANY_ID = ? ";
                params.add(customerCompanyId);
            } else {
                String inClause = String.join(",", Collections.nCopies(parentCompanyList.size(), "?"));
                queryStr += "WHERE (C.COMPANY_ID = ? OR C.COMPANY_ID IN (" + inClause + ")) ";
                params.add(customerCompanyId);
                params.addAll(parentCompanyList);
            }

        } else if ("Member".equals(role)) {
            queryStr += "WHERE C.COMPANY_ID = ? ";
            params.add(customerCompanyId);
        } else {

        }

        if (!queryStr.contains("WHERE ")) {
            queryStr += "WHERE ";
        } else {
            queryStr += "AND ";
        }
        queryStr += " (CONVERT(DATE, H.ORDER_DATE, 107) >= ? AND CONVERT(DATE, H.ORDER_DATE, 107) <= ? ) ";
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
            String searchPattern = "%" + search + "%";
            params.add(searchPattern);
            params.add(searchPattern);
            params.add(searchPattern);

        }

        if (filterId_group != null) {
            if (!queryStr.contains("WHERE ")) {
                queryStr += "WHERE ";
            } else {
                queryStr += "AND ";
            }
            queryStr += "(SG.STEP_ID_GROUP LIKE ? )";
            String filterPattern = "%" + filterId_group + "%";
            params.add(filterPattern);

        } 

        String sortClause = pageable.getSort().isSorted() ? pageable.getSort().stream()
                .map(order -> {
                    switch (order.getProperty()) {
                        case "orderDate":
                            return "H.ORDER_DATE " + order.getDirection().name();

                        case "stepId_group":
                            return "SG.STEP_ID_GROUP " + order.getDirection().name();
                        default:
                            throw new IllegalArgumentException("Invalid sort field: " + order.getProperty());
                    }
                }).collect(Collectors.joining(", "))
                : "H.ORDER_DATE DESC, SG.STEP_ID_GROUP ASC ";

        queryStr += "GROUP BY H.CUSTOMER_ID, H.ORDER_NO, H.ORDER_DATE, H.TOTAL_ORDER_AMT_INCVAT, H.STEP_ID, C.CUST_NAME, mc.COMPANY_NAME, mc.PARENT_COMPANY, mc.CUSTOMER_SAP, C.ROLE, SG.STEP_ID_GROUP , SG.STEP_ID_GROUP_NAME, SG.SHOW_STEP_ID_GROUP ";

        queryStr += " ORDER BY " + sortClause + " OFFSET ? ROWS FETCH NEXT ? ROWS ONLY";

        params.add(pageable.getPageNumber() * pageable.getPageSize());
        params.add(pageable.getPageSize());
        List<OrderHistoryDTO> historyList = new ArrayList<>();
        try {
            historyList = primaryJdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(OrderHistoryDTO.class), params.toArray());
            // historyList = jdbcTemplate.query(queryStr, new BeanPropertyRowMapper<>(OrderHistoryDTO.class),
            //         params.toArray());
        } catch (DataAccessException e) {
            System.out.println(e);
        }

        String sql = "SELECT COUNT(ORDER_ID) AS ORDER_COUNT FROM ( "
                + "SELECT DISTINCT H.ORDER_ID "
                + "FROM CMY_DEMAND_ORDER_H H "
                + "LEFT JOIN CM_MAS_STEP S ON S.STEP_ID = H.STEP_ID "
                + "LEFT JOIN CM_MAS_STEP_GROUP SG ON SG.STEP_ID_GROUP = S.STEP_ID_GROUP "
                + "LEFT JOIN CM_MAS_CUSTOMERS C ON C.CUSTOMER_ID = H.CUSTOMER_ID "
                + "LEFT JOIN CM_MAS_COMPANY mc ON mc.COMPANY_ID = C.COMPANY_ID ";

        List<Object> params2 = new ArrayList<>();

        if ("Administrator".equals(role)) {

        } else if ("Moderator".equals(role)) {
            if (parentCompanyList == null || parentCompanyList.isEmpty()) {
                sql += "WHERE C.COMPANY_ID = ? ";
                params2.add(customerCompanyId);
            } else {
                String inClause = String.join(",", Collections.nCopies(parentCompanyList.size(), "?"));
                sql += "WHERE (C.COMPANY_ID = ? OR C.COMPANY_ID IN (" + inClause + ")) ";

                params2.add(customerCompanyId);
                params2.addAll(parentCompanyList);
            }
        } else if ("Member".equals(role)) {
            sql += "WHERE C.COMPANY_ID = ? ";

            params2.add(customerCompanyId);
        } else {

        }

        if (!sql.contains("WHERE ")) {
            sql += "WHERE ";
        } else {
            sql += "AND ";
        }
        sql += " (CONVERT(DATE, H.ORDER_DATE, 107) >= ? AND CONVERT(DATE, H.ORDER_DATE, 107) <= ? ) ";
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
            String searchPattern = "%" + search + "%";
            params2.add(searchPattern);
            params2.add(searchPattern);
            params2.add(searchPattern);
        }

        if (filterId_group != null) {
            if (!sql.contains("WHERE ")) {
                sql += "WHERE ";
            } else {
                sql += "AND ";
            }
            sql += "(SG.STEP_ID_GROUP LIKE ? )";
            String filterPattern = "%" + filterId_group + "%";
            params2.add(filterPattern);

        }

        sql += "GROUP BY H.ORDER_ID "
                + ") AS A ";
                    
                int total =  primaryJdbcTemplate.queryForObject(sql, Integer.class, params2.toArray());
         

        //int total = jdbcTemplate.queryForObject(sql, Integer.class, params2.toArray());

        return new PageImpl<>(historyList, pageable, total);
    }

    public int getOrderCount(Integer cust_id) {
        String roleQuery = "SELECT ROLE FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String customerCompanyIdQuery = "SELECT COMPANY_ID FROM CM_MAS_CUSTOMERS WHERE CUSTOMER_ID = ?";
        String parentCompanyQuery = "SELECT COMPANY_ID FROM CM_MAS_COMPANY WHERE PARENT_COMPANY = ?";
        String role = "";
        String customerCompanyId = "";

        List<String> parentCompanyList = new ArrayList<>();

        try {
            role = primaryJdbcTemplate.queryForObject(roleQuery, new SingleColumnRowMapper<>(String.class), cust_id);
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Role: " + e.getMessage());
        }

        try {
            customerCompanyId = primaryJdbcTemplate.queryForObject(customerCompanyIdQuery,
                    new SingleColumnRowMapper<>(String.class), cust_id);
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Customer Company Id: " + e.getMessage());
        }

        try {
            parentCompanyList = primaryJdbcTemplate.query(parentCompanyQuery, new SingleColumnRowMapper<>(String.class),
                    customerCompanyId);
        } catch (DataAccessException e) {
            System.out.println("Failed to fetch Parent Company List: " + e.getMessage());
        }

        String sql = "SELECT COUNT(ORDER_ID) AS ORDER_COUNT FROM ( "
                + "SELECT DISTINCT H.ORDER_ID "
                + "FROM CMY_DEMAND_ORDER_H H "
                + "LEFT JOIN CM_MAS_CUSTOMERS C ON C.CUSTOMER_ID = H.CUSTOMER_ID "
                + "LEFT JOIN CM_MAS_COMPANY mc ON mc.COMPANY_ID = C.COMPANY_ID "
                + "WHERE H.STEP_ID = 10 ";

        List<Object> params = new ArrayList<>();

        if ("Administrator".equals(role)) {

        } else if ("Moderator".equals(role)) {
            if (parentCompanyList == null || parentCompanyList.isEmpty()) {
                sql += "AND C.COMPANY_ID = ? ";
                params.add(customerCompanyId);
            } else {
                String inClause = String.join(",", Collections.nCopies(parentCompanyList.size(), "?"));
                sql += "AND (C.COMPANY_ID = ? OR C.COMPANY_ID IN (" + inClause + ")) ";

                params.add(customerCompanyId);
                params.addAll(parentCompanyList);
            }

        } else if ("Member".equals(role)) {
            sql += "AND C.COMPANY_ID = ? ";
            params.add(customerCompanyId);

        } else {
            return 0;
        }

        sql += "GROUP BY H.ORDER_ID "
                + ") AS A ";

        int orderCount = 0;
        try {
            orderCount = primaryJdbcTemplate.queryForObject(sql, Integer.class, params.toArray());
        } catch (DataAccessException e) {
            System.out.println(e);
        }

        return orderCount;

    }

    public List<StepIdGroupDTO> getStepIdGroup() {
    // String sql = "SELECT STEP_ID_GROUP, STEP_ID_GROUP_NAME, SHOW_STEP_ID_GROUP FROM CM_MAS_STEP_GROUP";
    String sql = "SELECT DISTINCT SG.STEP_ID_GROUP, SG.STEP_ID_GROUP_NAME, SG.SHOW_STEP_ID_GROUP, S.STEP_ID " + 
                "FROM CM_MAS_STEP_GROUP SG " + 
                "LEFT JOIN CM_MAS_STEP S ON S.STEP_ID_GROUP = SG.STEP_ID_GROUP ";
    return primaryJdbcTemplate.query(sql, new BeanPropertyRowMapper<>(StepIdGroupDTO.class));
}
}
