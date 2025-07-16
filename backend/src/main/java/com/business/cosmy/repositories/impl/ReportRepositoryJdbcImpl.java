package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.dto.PrintQuotationReportDTO;
import com.business.cosmy.repositories.jdbc.ReportRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class ReportRepositoryJdbcImpl implements ReportRepositoryJdbc {

    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public ReportRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }
	
	@Override
	public List<PrintQuotationReportDTO> PrintQuotationPageReportByOrderNo(String orderno) {

		String sSql = "WITH numberedrows AS (" +
				"    SELECT" +
				"        dd.ORDER_NO AS orderno," +
				"        ISNULL(d.SALES_NUMBER, '-') AS salesorderno, " +
				"        ISNULL(LEFT(d.MATERIAL, 6), '-') AS style, " +
				"        d.MATERIAL, " +
				"        ISNULL(LEFT(d.MATERIAL, 10), '-') AS items," +
				"        ISNULL(pc.BUS_NAME, '') AS bus_name, " +
				"        ISNULL(mb.BUS_DESC, '') AS bus_desc, " +
				"        dd.REQ_QTY AS req_qty, " +
				"        d.NET_VALUE AS net_value, " +
				"        d.TAX_AMOUNT AS tax_amount, " +
				"        d.CUM_CF_QTY AS cf_qty, " +
				"        h.DISCOUNT_RATE AS discount_rate, " +
				"        h.BILLING_NO AS billing_no, " +
				"        FORMAT(CONVERT(DATE, h.billing_date, 103), 'dd.MM.yyyy') AS billing_date, " +
				"        dd.PRICE_INCVAT AS price, " +
				"        dd.PRICE_EXCVAT AS price_excvat, " +
				"        ROW_NUMBER() OVER ( " +
				"            PARTITION BY dd.ORDER_NO, h.BILLING_NO, d.REF_ID, LEFT(d.MATERIAL, 6), dd.PRICE_INCVAT " +
				"            ORDER BY dd.ORDER_NO " +
				"        ) AS row_no, " +
				"        pt.ISCal_DSICOUNT_RATE " +
				"    FROM cosmy_online.dbo.cm_sap_sales_order_d d " +
				"    INNER JOIN cosmy_online.dbo.cmy_demand_order_d dd ON d.ORDER_NO = dd.ORDER_NO  " +
				"    INNER JOIN cosmy_online.dbo.cm_sap_sales_order_h h ON d.ORDER_NO = h.ORDER_NO AND d.SALES_NUMBER = h.SALES_ORDER_NO"
				+
				"    INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh ON dd.ORDER_NO = dh.ORDER_NO  " +
				"    LEFT JOIN cosmy_online.dbo.cm_total_discounted td ON d.REF_ID = td.REF_ID " +
				"    LEFT JOIN cosmy_online.dbo.cm_mas_prodgrp_code pc ON LEFT(d.MATERIAL, 3) = pc.PRODGRP_CODE " +
				"    INNER JOIN cosmy_online.dbo.cm_mas_product_type pt ON pc.PRODUCT_TYPE_ID = pt.PRODUCT_TYPE_ID " +
				"    LEFT JOIN cosmy_online.dbo.cm_mas_business mb ON pc.BUS_NAME = mb.BUS_NAME " +
				"    WHERE LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR  " +
				"        AND dh.STEP_ID >= 50  " +
				"        AND dh.STEP_ID != 99 " +
				"        AND d.ORDER_NO = ? " +
				"    GROUP BY  " +
				"        dd.ORDER_NO, " +
				"        d.SALES_NUMBER, " +
				"        LEFT(d.MATERIAL, 6), " +
				"        LEFT(d.MATERIAL, 10), " +
				"        dd.REQ_QTY, " +
				"        pc.BUS_NAME, " +
				"        mb.BUS_DESC, " +
				"        d.CUM_CF_QTY, " +
				"        d.NET_VALUE, " +
				"        d.TAX_AMOUNT, " +
				"        dd.ORDER_AMT_EXCVAT, " +
				"        dd.PRICE_INCVAT, " +
				"        d.REF_ID, " +
				"        h.BILLING_DATE, " +
				"        h.TOT_QTY, " +
				"        h.BILLING_NO, " +
				"        h.DISCOUNT_RATE, " +
				"        dd.PRICE_EXCVAT, " +
				"        pt.ISCal_DSICOUNT_RATE, " +
				"        d.MATERIAL " +
				"), " +
				"sub_style AS ( " +
				"    SELECT " +
				"        orderno, " +
				"        salesorderno, " +
				"        billing_date, " +
				"        billing_no, " +
				"        style, " +
				"        MATERIAL, " +
				"        bus_name, " +
				"        bus_desc, " +
				"        discount_rate, " +
				"        price, " +
				"        price * SUM(cf_qty) AS price_incvat, " +
				"        net_value + tax_amount AS amount_incvat, " +
				"        SUM(cf_qty) AS total_cf_qty, " +
				"        SUM(CASE " +
				"            WHEN ISCal_DSICOUNT_RATE = 'Y' THEN cf_qty " +
				"            ELSE 0 " +
				"        END) AS total_qty_discount " +
				"    FROM numberedrows " +
				"    GROUP BY " +
				"        orderno," +
				"        salesorderno," +
				"        billing_date," +
				"        billing_no," +
				"        style," +
				"        bus_name," +
				"        bus_desc," +
				"        discount_rate," +
				"        price," +
				"        net_value," +
				"        tax_amount," +
				"        MATERIAL" +
				") " +
				"SELECT " +
				"    orderno, " +
				"    billing_date, " +
				"    billing_no, " +
				"    style, " +
				"    discount_rate, " +
				"    SUM(price_incvat) AS price_incvat, " +
				"    SUM(amount_incvat) AS amount_incvat, " +
				"    SUM(total_cf_qty) AS total_cf_qty, " +
				"    SUM(total_qty_discount) AS total_qty_discount" +
				"    FROM " +
				"	sub_style " +
				"GROUP BY " +
				"    orderno, " +
				"    billing_date, " +
				"    billing_no, " +
				"    style, " +
				"    discount_rate;";

		List<Object> params = new ArrayList<>();
		params.add(orderno);
		List<PrintQuotationReportDTO> response = new ArrayList<>();

		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<>(PrintQuotationReportDTO.class),
					params.toArray());
			System.out.println(" executing query: " + response);
		} catch (DataAccessException e) {
			System.out.println("Error executing query: " + e.getMessage());
		}

		return response;
	}

	@Override
	public List<PrintQuotationReportDTO> PrintQuotationReportByOrderNo(String orderno) {

		String sSql = "SELECT DISTINCT " +
              "    dd.ORDER_NO AS orderno, " +
              "    ISNULL(d.SALES_NUMBER,'-') AS salesorderno, " +
              "    ISNULL(d.REF_ID,'-') AS ref_id, " +
              "    ISNULL(pc.BUS_NAME, '-') AS bus_name, " +
              "    ISNULL(mb.BUS_DESC, '-') AS bus_desc, " +
              "    ISNULL(LEFT(d.MATERIAL, 6), dd.STYLE) AS style, " +
              "    ISNULL(LEFT(d.MATERIAL, 10), dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR) AS items, " +
              "    dd.REQ_QTY AS req_qty, " +
              "    ISNULL(d.CUM_CF_QTY, 0) AS cf_qty, " +
              "    ISNULL(h.DISCOUNT_RATE, 0) AS discount_rate, " +
              "    ISNULL(h.TOT_QTY,'-') AS tot_qty, " +
              "    ISNULL(h.BILLING_NO,'-') AS billing_no, " +
              "    CASE " +
              "        WHEN h.billing_date IS NULL THEN '-' " +
              "        ELSE FORMAT(CONVERT(DATE, h.billing_date, 103), 'dd.MM.yyyy') " +
              "    END AS billing_date, " +
              "    dd.PRICE_INCVAT AS price, " +
              "    dd.PRICE_EXCVAT AS price_excvat, " +
              "    CASE " +
              "        WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "        ELSE dd.PRICE_EXCVAT * d.CUM_CF_QTY " +
              "    END AS ex_amount, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ROUND((dd.PRICE_EXCVAT * d.CUM_CF_QTY) * (ISNULL(h.DISCOUNT_RATE, 0) / 100.0), 2) " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS ex_discount, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ROUND( " +
              "                (((dd.PRICE_EXCVAT * d.CUM_CF_QTY) - " +
              "                  (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0)) * 1.07) " +
              "                - " +
              "                ( " +
              "                    ((dd.PRICE_EXCVAT * d.CUM_CF_QTY) - " +
              "                     (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0)) * 0.07 " +
              "                ), " +
              "            2) " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS ex_net, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ( " +
              "                ((dd.PRICE_EXCVAT * d.CUM_CF_QTY) - " +
              "                 (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0)) " +
              "                * 0.07 " +
              "            ) " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS vat, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ( " +
              "                (dd.PRICE_EXCVAT * d.CUM_CF_QTY) " +
              "                - (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0) " +
              "            ) * 1.07 " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS total_amount " +
              "FROM cosmy_online.dbo.cmy_demand_order_d dd " +
              "INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh " +
              "    ON dd.ORDER_NO = dh.ORDER_NO " +
              "LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_d d " +
              "    ON d.order_no = dd.order_no " +
              "    AND LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR " +
              "LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_h h " +
              "    ON d.ORDER_NO = h.ORDER_NO " +
              "    AND d.SALES_NUMBER = h.SALES_ORDER_NO " +
              "LEFT JOIN cosmy_online.dbo.cm_mas_prodgrp_code pc " +
              "    ON LEFT(d.MATERIAL, 3) = pc.PRODGRP_CODE " +
              "LEFT JOIN cosmy_online.dbo.cm_mas_business mb " +
              "    ON pc.BUS_NAME = mb.BUS_NAME " +
              "WHERE dh.STEP_ID >= 50 " +
              "    AND dh.STEP_ID != 99 " +
              "    AND ISNULL(d.CUM_CF_QTY, 0) != 0 " +
              "    AND dd.ORDER_NO = ?";

		List<Object> params = new ArrayList<>();
		params.add(orderno);
		List<PrintQuotationReportDTO> response = new ArrayList<>();

		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<>(PrintQuotationReportDTO.class),
					params.toArray());
			System.out.println(" executing query: " + response);
		} catch (DataAccessException e) {
			System.out.println("Error executing query: " + e.getMessage());
		}

		return response;
	}

	@Override
	public List<PrintQuotationReportDTO> PrintQuotationNoItemsReportByOrderNo(String orderno) {

		String sSql = "SELECT DISTINCT " +
              "    dd.ORDER_NO AS orderno, " +
              "    ISNULL(d.SALES_NUMBER,'-') AS salesorderno, " +
              "    ISNULL(d.REF_ID,'-') AS ref_id, " +
              "    ISNULL(pc.BUS_NAME, '-') AS bus_name, " +
              "    ISNULL(mb.BUS_DESC, '-') AS bus_desc, " +
              "    ISNULL(LEFT(d.MATERIAL, 6), dd.STYLE) AS style, " +
              "    ISNULL(LEFT(d.MATERIAL, 10), dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR) AS items, " +
              "    dd.REQ_QTY AS req_qty, " +
              "    ISNULL(d.CUM_CF_QTY, 0) AS cf_qty, " +
              "    ISNULL(h.DISCOUNT_RATE, 0) AS discount_rate, " +
              "    ISNULL(h.TOT_QTY,'-') AS tot_qty, " +
              "    ISNULL(h.BILLING_NO,'-') AS billing_no, " +
              "    CASE " +
              "        WHEN h.billing_date IS NULL THEN '-' " +
              "        ELSE FORMAT(CONVERT(DATE, h.billing_date, 103), 'dd.MM.yyyy') " +
              "    END AS billing_date, " +
              "    dd.PRICE_INCVAT AS price, " +
              "    dd.PRICE_EXCVAT AS price_excvat, " +
              "    CASE " +
              "        WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "        ELSE dd.PRICE_EXCVAT * d.CUM_CF_QTY " +
              "    END AS ex_amount, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ROUND((dd.PRICE_EXCVAT * d.CUM_CF_QTY) * (ISNULL(h.DISCOUNT_RATE, 0) / 100.0), 2) " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS ex_discount, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ROUND( " +
              "                (((dd.PRICE_EXCVAT * d.CUM_CF_QTY) - " +
              "                  (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0)) * 1.07) " +
              "                - " +
              "                ( " +
              "                    ((dd.PRICE_EXCVAT * d.CUM_CF_QTY) - " +
              "                     (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0)) * 0.07 " +
              "                ), " +
              "            2) " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS ex_net, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ( " +
              "                ((dd.PRICE_EXCVAT * d.CUM_CF_QTY) - " +
              "                 (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0)) " +
              "                * 0.07 " +
              "            ) " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS vat, " +
              "    CAST( " +
              "        CASE " +
              "            WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 " +
              "            ELSE ( " +
              "                (dd.PRICE_EXCVAT * d.CUM_CF_QTY) " +
              "                - (dd.PRICE_EXCVAT * d.CUM_CF_QTY * ISNULL(h.DISCOUNT_RATE, 0) / 100.0) " +
              "            ) * 1.07 " +
              "        END " +
              "    AS DECIMAL(18, 2)) AS total_amount " +
              "FROM cosmy_online.dbo.cmy_demand_order_d dd " +
              "INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh " +
              "    ON dd.ORDER_NO = dh.ORDER_NO " +
              "LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_d d " +
              "    ON d.order_no = dd.order_no " +
              "    AND LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR " +
              "LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_h h " +
              "    ON d.ORDER_NO = h.ORDER_NO " +
              "    AND d.SALES_NUMBER = h.SALES_ORDER_NO " +
              "LEFT JOIN cosmy_online.dbo.cm_mas_prodgrp_code pc " +
              "    ON LEFT(d.MATERIAL, 3) = pc.PRODGRP_CODE " +
              "LEFT JOIN cosmy_online.dbo.cm_mas_business mb " +
              "    ON pc.BUS_NAME = mb.BUS_NAME " +
              "WHERE dh.STEP_ID >= 50 " +
              "    AND dh.STEP_ID != 99 " +
              "    AND ISNULL(d.CUM_CF_QTY, 0) = 0 " + 
              "    AND dd.ORDER_NO = ?";

		List<Object> params = new ArrayList<>();
		params.add(orderno);
		List<PrintQuotationReportDTO> response = new ArrayList<>();

		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<>(PrintQuotationReportDTO.class),
					params.toArray());
			System.out.println(" executing query: " + response);
		} catch (DataAccessException e) {
			System.out.println("Error executing query: " + e.getMessage());
		}

		return response;
	}

}
