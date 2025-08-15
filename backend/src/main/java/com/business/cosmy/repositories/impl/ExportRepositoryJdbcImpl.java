package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import com.business.cosmy.dto.OrderExportExcelDTO;
import com.business.cosmy.repositories.jdbc.ExportRepositoryJdbc;
import jakarta.transaction.Transactional;

@Transactional
@Repository
public class ExportRepositoryJdbcImpl implements ExportRepositoryJdbc {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public ExportRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<OrderExportExcelDTO> fineByOrderNo(String startDate, String endDate,
            String search, int pageNo, int rowsPerPage) {
        List<OrderExportExcelDTO> orderList = new ArrayList<>();

        String checkOrderNoSql = """
                    SELECT COUNT(1)
                    FROM COSMY_ONLINE.dbo.CM_SAP_SALES_ORDER_D
                    WHERE ORDER_NO LIKE ?
                """;

        try {
            String sql;
            Object[] params;

            boolean isSearchOrderNo = false;

            if (search != null && !search.trim().isEmpty()) {
                Integer count = jdbcTemplate.queryForObject(
                        checkOrderNoSql,
                        new Object[] { "%" + search.trim() + "%" },
                        Integer.class);
                isSearchOrderNo = count != null && count > 0;
            }

            int offset = pageNo * rowsPerPage;

            sql = """
                    		    WITH numberedrows AS (
                        SELECT
                            dd.ORDER_NO AS orderno,
                            ISNULL(LEFT(d.MATERIAL, 6), '-') AS style,
                            ISNULL(LEFT(d.MATERIAL, 10), '-') AS items,
                    		CAST(
                    			ROUND(
                    				CASE
                    					WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0
                    					ELSE (d.SUB_TOTAL / d.CUM_CF_QTY) * 1.07
                    				END,
                    			0) AS DECIMAL(18, 2)
                    		) AS price,

                            dd.REQ_QTY AS req_qty,
                            d.CUM_CF_QTY AS cf_qty,
                            h.DISCOUNT_RATE AS discount_rate,
                            h.BILLING_NO AS billing_no,
                            h.billing_date AS billing_date,
                            CAST(
                                ROUND(
                                    CASE
                                        WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0
                                        ELSE (d.SUB_TOTAL / d.CUM_CF_QTY)
                                    END,
                                2) AS DECIMAL(18, 2)
                            ) AS price_excvat,
                    		   CAST(
                                ROUND(
                                    CASE
                                        WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0
                                        ELSE (d.SUB_TOTAL / d.CUM_CF_QTY) * 0.07
                                    END,
                                2) AS DECIMAL(18, 2)
                            ) AS vat,
                            h.tot_amount AS totamount,
                            ROW_NUMBER() OVER (
                                PARTITION BY dd.ORDER_NO, h.BILLING_NO, d.REF_ID, LEFT(d.MATERIAL, 6), (d.SUB_TOTAL / d.CUM_CF_QTY) * 1.07

                                ORDER BY dd.ORDER_NO
                            ) AS row_no
                        FROM cosmy_online.dbo.cm_sap_sales_order_d d
                        INNER JOIN cosmy_online.dbo.cmy_demand_order_d dd ON d.order_no = dd.order_no
                        INNER JOIN cosmy_online.dbo.cm_sap_sales_order_h h ON d.ORDER_NO = h.ORDER_NO AND d.SALES_NUMBER = h.SALES_ORDER_NO

                        INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh ON dd.ORDER_NO = dh.ORDER_NO
                        WHERE LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR
                            AND dh.STEP_ID >= 50
                            AND dh.STEP_ID != 99
                            AND CONVERT(DATE, h.BILLING_DATE) BETWEEN ? AND ?
                            AND d.ORDER_NO LIKE ?
                        GROUP BY
                            dd.ORDER_NO, d.SALES_NUMBER, LEFT(d.MATERIAL, 6), LEFT(d.MATERIAL, 10),
                            dd.REQ_QTY,  d.CUM_CF_QTY, dd.ORDER_AMT_EXCVAT,
                            dd.PRICE_EXCVAT, d.REF_ID, h.BILLING_DATE, h.TOT_QTY, h.BILLING_NO,
                            h.DISCOUNT_RATE, dd.PRICE_EXCVAT,d.MATERIAL, h.TOT_AMOUNT, d.SUB_TOTAL,d.TAX_AMOUNT

                    )

                        SELECT
                            orderno, billing_date, style,items
                            items,
                    		price,
                            price_excvat ,
                            SUM(cf_qty) AS total_cf_qty,
                    		vat

                        FROM numberedrows
                        GROUP BY orderno, billing_date, billing_no, style,
                                 discount_rate, price_excvat,price,items,vat
                        ORDER BY orderno DESC
                    		  OFFSET ? ROWS FETCH NEXT ? ROWS ONLY
                    		""";
            params = new Object[] { startDate, endDate, "%" + search.trim() + "%", offset, rowsPerPage };

            orderList = jdbcTemplate.query(
                    sql,
                    params,
                    new BeanPropertyRowMapper<>(OrderExportExcelDTO.class));

        } catch (DataAccessException e) {
            System.out.println("Error querying packing list: " + e.getMessage());
        }

        return orderList;
    }

    @Override
    public long countItems(String startDate, String endDate, String search) {
        String checkOrderNoSql = """
                    SELECT COUNT(1)
                    FROM COSMY_ONLINE.dbo.CM_SAP_SALES_ORDER_D
                    WHERE ORDER_NO LIKE ?
                """;

        boolean isSearchOrderNo = false;
        if (search != null && !search.trim().isEmpty()) {
            Integer count = jdbcTemplate.queryForObject(
                    checkOrderNoSql,
                    new Object[] { "%" + search.trim() + "%" },
                    Integer.class);
            isSearchOrderNo = count != null && count > 0;

        }

        String sql;
        Object[] params;

        sql = """
                                  WITH numberedrows AS (
                    SELECT
                        dd.ORDER_NO AS orderno,
                        ISNULL(LEFT(d.MATERIAL, 6), '-') AS style,
                        ISNULL(LEFT(d.MATERIAL, 10), '-') AS items,
                        CAST(
                            ROUND(
                                CASE
                                    WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0
                                    ELSE (d.SUB_TOTAL / d.CUM_CF_QTY) * 1.07
                                END,
                            0) AS DECIMAL(18, 2)
                        ) AS price,
                        dd.REQ_QTY AS req_qty,
                        d.CUM_CF_QTY AS cf_qty,
                        h.billing_date AS billing_date,
                        CAST(
                            ROUND(
                                CASE
                                    WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0
                                    ELSE (d.SUB_TOTAL / d.CUM_CF_QTY)
                                END,
                            2) AS DECIMAL(18, 2)
                        ) AS price_excvat,
                        CAST(
                            ROUND(
                                CASE
                                    WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0
                                    ELSE (d.SUB_TOTAL / d.CUM_CF_QTY) * 0.07
                                END,
                            2) AS DECIMAL(18, 2)
                        ) AS vat,
                        h.tot_amount AS totamount,
                        ROW_NUMBER() OVER (
                            PARTITION BY dd.ORDER_NO, h.BILLING_NO, d.REF_ID, LEFT(d.MATERIAL, 6), (d.SUB_TOTAL / d.CUM_CF_QTY) * 1.07
                            ORDER BY dd.ORDER_NO
                        ) AS row_no
                    FROM cosmy_online.dbo.cm_sap_sales_order_d d
                    INNER JOIN cosmy_online.dbo.cmy_demand_order_d dd ON d.order_no = dd.order_no
                    INNER JOIN cosmy_online.dbo.cm_sap_sales_order_h h ON d.ORDER_NO = h.ORDER_NO AND d.SALES_NUMBER = h.SALES_ORDER_NO
                    INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh ON dd.ORDER_NO = dh.ORDER_NO
                    WHERE LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR
                        AND dh.STEP_ID >= 50
                        AND dh.STEP_ID != 99
                        AND CONVERT(DATE, h.BILLING_DATE) BETWEEN ? AND ?
                        AND d.ORDER_NO LIKE ?
                    GROUP BY
                        dd.ORDER_NO, d.SALES_NUMBER, LEFT(d.MATERIAL, 6), LEFT(d.MATERIAL, 10),
                        dd.REQ_QTY,d.CUM_CF_QTY, dd.ORDER_AMT_EXCVAT,
                        dd.PRICE_EXCVAT, d.REF_ID, h.BILLING_DATE, h.TOT_QTY, h.BILLING_NO,
                        h.DISCOUNT_RATE, dd.PRICE_EXCVAT,d.MATERIAL, h.TOT_AMOUNT, d.SUB_TOTAL,d.TAX_AMOUNT
                )
                SELECT COUNT(*)
                FROM numberedrows

                                    """;

        params = new Object[] { startDate, endDate, "%" + (search != null ? search.trim() : "") + "%" };

        try {
            return jdbcTemplate.queryForObject(sql, params, Long.class);
        } catch (Exception e) {
            System.out.println("Error counting packing items: " + e.getMessage());
            return 0;
        }

    }

}
