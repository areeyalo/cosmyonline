package com.business.cosmy.repositories.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import com.business.cosmy.dto.OrderNoPrintQuotationReportDTO;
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
	public List<OrderNoPrintQuotationReportDTO> PrintQuotationPageReportByOrderNo(String orderno) {

		String sSql = "WITH numberedrows AS (  " +
				"    SELECT  " +
				"        dd.ORDER_NO AS orderno,  " +
				"        ISNULL(d.SALES_NUMBER, '-') AS salesorderno,  " +
				"        ISNULL(LEFT(d.MATERIAL, 6), '-') AS style,  " +
				"        d.MATERIAL AS material,  " +
				"        ISNULL(LEFT(d.MATERIAL, 10), '-') AS items,  " +
				"        ISNULL(pc.BUS_NAME, '') AS bus_name,  " +
				"        ISNULL(mb.BUS_DESC, '') AS bus_desc,  " +
				"        dd.REQ_QTY AS req_qty,  " +
				"        d.CUM_CF_QTY AS cf_qty,  " +
				"        h.DISCOUNT_RATE AS discount_rate,  " +
				"        h.BILLING_NO AS billing_no,  " +
				"        FORMAT(CONVERT(DATE, h.billing_date, 103), 'dd.MM.yyyy') AS billing_date,  " +
				"        CAST(  " +
				"            ROUND(  " +
				"                CASE   " +
				"                    WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0   " +
				"                    ELSE (d.SUB_TOTAL / d.CUM_CF_QTY)    " +
				"                END,  " +
				"            2) AS DECIMAL(18, 2)  " +
				"        ) AS price_excvat,  " +
				"        h.tot_amount AS totamount,  " +
				"        ROW_NUMBER() OVER (  " +
				"            PARTITION BY dd.ORDER_NO, h.BILLING_NO, d.REF_ID, LEFT(d.MATERIAL, 6), (d.SUB_TOTAL / d.CUM_CF_QTY) * 1.07  "
				+
				"            ORDER BY dd.ORDER_NO  " +
				"        ) AS row_no,  " +
				"        pt.ISCal_DSICOUNT_RATE  " +
				"    FROM cosmy_online.dbo.cm_sap_sales_order_d d  " +
				"    INNER JOIN cosmy_online.dbo.cmy_demand_order_d dd ON d.order_no = dd.order_no  " +
				"    INNER JOIN cosmy_online.dbo.cm_sap_sales_order_h h ON d.ORDER_NO = h.ORDER_NO AND d.SALES_NUMBER = h.SALES_ORDER_NO  "
				+
				"    INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh ON dd.ORDER_NO = dh.ORDER_NO  " +
				"    LEFT JOIN cosmy_online.dbo.cm_total_discounted td ON d.REF_ID = td.REF_ID  " +
				"    LEFT JOIN cosmy_online.dbo.cm_mas_prodgrp_code pc ON LEFT(d.MATERIAL, 3) = pc.PRODGRP_CODE  " +
				"    INNER JOIN cosmy_online.dbo.cm_mas_product_type pt ON pc.PRODUCT_TYPE_ID = pt.PRODUCT_TYPE_ID  " +
				"    LEFT JOIN cosmy_online.dbo.cm_mas_business mb ON pc.BUS_NAME = mb.BUS_NAME  " +
				"    WHERE LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR  " +
				"        AND dh.STEP_ID >= 50  " +
				"        AND dh.STEP_ID != 99  " +
				"        AND d.ORDER_NO = ? " +
				"    GROUP BY  " +
				"        dd.ORDER_NO, d.SALES_NUMBER, LEFT(d.MATERIAL, 6), LEFT(d.MATERIAL, 10),  " +
				"        dd.REQ_QTY, pc.BUS_NAME, mb.BUS_DESC, d.CUM_CF_QTY, dd.ORDER_AMT_EXCVAT,  " +
				"        dd.PRICE_EXCVAT, d.REF_ID, h.BILLING_DATE, h.TOT_QTY, h.BILLING_NO,  " +
				"        h.DISCOUNT_RATE, dd.PRICE_EXCVAT, pt.ISCal_DSICOUNT_RATE, d.MATERIAL, h.TOT_AMOUNT, d.SUB_TOTAL     "
				+
				"),  " +
				"sub_style AS (  " +
				"    SELECT  " +
				"        orderno, salesorderno, billing_date, billing_no, style, material,  " +
				"        bus_name, bus_desc, discount_rate,  " +
				"        price_excvat * SUM(cf_qty) AS price_excvat,  " +
				"        SUM(cf_qty) AS total_cf_qty,  " +
				"        SUM(CASE WHEN ISCal_DSICOUNT_RATE = 'Y' THEN cf_qty ELSE 0 END) AS total_qty_discount,  " +
				"        totamount  " +
				"    FROM numberedrows  " +
				"    GROUP BY orderno, salesorderno, billing_date, billing_no, style,  " +
				"             bus_name, bus_desc, discount_rate, price_excvat, material, totamount  " +
				")  " +
				"SELECT  " +
				"    orderno, billing_date, billing_no, style, discount_rate,  " +
				"    SUM(price_excvat) AS price_excvat,  " +
				"    CAST(ROUND(CAST(SUM(price_excvat) AS decimal(18,3)) - CAST(SUM(price_excvat) * discount_rate / 100.0 AS decimal(18,3)), 2) AS decimal(18,2)) AS amount_excvat,  "
				+
				"    SUM(total_cf_qty) AS total_cf_qty,  " +
				"    SUM(total_qty_discount) AS total_qty_discount,  " +
				"    totamount  " +
				"FROM sub_style  " +
				"GROUP BY orderno, billing_date, billing_no, style, discount_rate, totamount;";

		List<Object> params = new ArrayList<>();
		params.add(orderno);
		List<OrderNoPrintQuotationReportDTO> response = new ArrayList<>();

		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<>(OrderNoPrintQuotationReportDTO.class),
					params.toArray());
			System.out.println(" executing query: " + response);
		} catch (DataAccessException e) {
			System.out.println("Error executing query: " + e.getMessage());
		}

		return response;
	}

	@Override
	public List<OrderNoPrintQuotationReportDTO> PrintQuotationReportByOrderNo(String orderno) {

		String sSql = "SELECT  " +
				"    orderno,  " +
				"    salesorderno,  " +
				"    ref_id,  " +
				"    bus_name,  " +
				"    bus_desc,  " +
				"    style,  " +
				"    items,  " +
				"    req_qty,  " +
				"    SUM(cf_qty) AS cf_qty,  " +
				"    billing_no,  " +
				"    billing_date,  " +
				"    discount_rate,  " +
				"    price,  " +
				"    price_excvat,  " +
				"    SUM(ex_amount) AS ex_amount,  " +
				"    SUM(ex_discount) AS ex_discount,  " +
				"    SUM(ex_net) AS ex_net,  " +
				"    SUM(vat) AS vat,  " +
				"    SUM(total_amount) AS total_amount  " +
				"FROM (  " +
				"    SELECT DISTINCT  " +
				"        dd.ORDER_NO AS orderno,  " +
				"        ISNULL(d.SALES_NUMBER, '-') AS salesorderno,  " +
				"        ISNULL(d.REF_ID, '-') AS ref_id,  " +
				"        ISNULL(pc.BUS_NAME, '-') AS bus_name,  " +
				"        ISNULL(mb.BUS_DESC, '-') AS bus_desc,  " +
				"        ISNULL(LEFT(d.MATERIAL, 6), dd.STYLE) AS style,  " +
				"        ISNULL(LEFT(d.MATERIAL, 10), dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR) AS items,  " +
				"        dd.REQ_QTY AS req_qty,  " +
				"        ISNULL(d.CUM_CF_QTY, 0) AS cf_qty,  " +
				"        ISNULL(h.DISCOUNT_RATE, 0) AS discount_rate,  " +
				"        ISNULL(h.BILLING_NO, '-') AS billing_no,  " +
				"        ROW_NUMBER() OVER (  " +
				"            PARTITION BY dd.ORDER_NO, d.SALES_NUMBER, d.REF_ID, LEFT(d.MATERIAL, 10), dd.PRICE_INCVAT  "
				+
				"            ORDER BY dd.ORDER_NO  " +
				"        ) AS row_no,  " +
				"        CASE  " +
				"            WHEN h.billing_date IS NULL THEN '-'  " +
				"            ELSE FORMAT(CONVERT(DATE, h.billing_date, 103), 'dd.MM.yyyy')  " +
				"        END AS billing_date,  " +
				"        CAST( " +
				"            ROUND( " +
				"                CASE  " +
				"                    WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0  " +
				"                    ELSE (d.SUB_TOTAL / d.CUM_CF_QTY) * 1.07  " +
				"                END, " +
				"            0) AS DECIMAL(18, 2) " +
				"        ) AS price, " +
				"        CAST( " +
				"            ROUND( " +
				"                CASE  " +
				"                    WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0  " +
				"                    ELSE (d.SUB_TOTAL / d.CUM_CF_QTY)   " +
				"                END, " +
				"            2) AS DECIMAL(18, 2) " +
				"        ) AS price_excvat, " +
				"        CAST(  " +
				"            CASE WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 ELSE d.SUB_TOTAL  " +
				"            END AS DECIMAL(18, 2)) AS ex_amount,  " +
				"        CAST(  " +
				"            CASE  WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 ELSE d.DISC_TOTAL  " +
				"            END AS DECIMAL(18, 2)) AS ex_discount,  " +
				"        CAST(  " +
				"            CASE  WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 ELSE d.NET_VALUE  " +
				"            END AS DECIMAL(18, 2)) AS ex_net,  " +
				"        CAST(  " +
				"            CASE  WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 ELSE d.TAX_AMOUNT  " +
				"            END AS DECIMAL(18, 2)) AS vat,  " +
				"        CAST(  " +
				"            CASE  WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0 ELSE (d.NET_VALUE + d.TAX_AMOUNT)  " +
				"            END AS DECIMAL(18, 2)) AS total_amount  " +
				"    FROM cosmy_online.dbo.cmy_demand_order_d dd  " +
				"    INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh ON dd.ORDER_NO = dh.ORDER_NO  " +
				"    LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_d d ON d.order_no = dd.order_no  " +
				"        AND LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR  " +
				"    LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_h h ON d.ORDER_NO = h.ORDER_NO  " +
				"        AND d.SALES_NUMBER = h.SALES_ORDER_NO  " +
				"    LEFT JOIN cosmy_online.dbo.cm_mas_prodgrp_code pc ON LEFT(d.MATERIAL, 3) = pc.PRODGRP_CODE  " +
				"    LEFT JOIN cosmy_online.dbo.cm_mas_business mb ON pc.BUS_NAME = mb.BUS_NAME  " +
				"    WHERE dh.STEP_ID >= 50 AND dh.STEP_ID != 99  " +
				"        AND ISNULL(d.CUM_CF_QTY, 0) != 0  " +
				"        AND dd.ORDER_NO = ?  " +
				") AS SubQueryAlias  " +
				"GROUP BY  " +
				"    orderno, salesorderno, ref_id, bus_name, bus_desc,  " +
				"    req_qty, discount_rate, style, items,  " +
				"    billing_no, billing_date, price, price_excvat  " +
				"ORDER BY  " +
				"    salesorderno ASC, style ASC, items ASC;";

		List<Object> params = new ArrayList<>();
		params.add(orderno);
		List<OrderNoPrintQuotationReportDTO> response = new ArrayList<>();

		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<>(OrderNoPrintQuotationReportDTO.class),
					params.toArray());
			System.out.println(" executing query: " + response);
		} catch (DataAccessException e) {
			System.out.println("Error executing query: " + e.getMessage());
		}

		return response;
	}

	@Override
	public List<OrderNoPrintQuotationReportDTO> PrintQuotationNoItemsReportByOrderNo(String orderno) {

		String sSql = ""
				+ "WITH ItemSummary AS (\n"
				+ "    SELECT\n"
				+ "        dd.ORDER_NO,\n"
				+ "        item_code = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR,\n"
				+ "        req_qty_total = MAX(dd.REQ_QTY),\n"
				+ "        got_qty_total = SUM(ISNULL(d.CUM_CF_QTY,0))\n"
				+ "    FROM cosmy_online.dbo.cmy_demand_order_d dd\n"
				+ "    INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh \n"
				+ "        ON dd.ORDER_NO = dh.ORDER_NO\n"
				+ "    LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_d d \n"
				+ "        ON d.order_no = dd.order_no\n"
				+ "        AND LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR\n"
				+ "    WHERE dh.STEP_ID >= 50 AND dh.STEP_ID != 99\n"
				+ "    AND dd.ORDER_NO = ?\n"
				+ "    GROUP BY dd.ORDER_NO, dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR\n"
				+ "    HAVING SUM(ISNULL(d.CUM_CF_QTY,0)) < MAX(dd.REQ_QTY)\n"
				+ ")\n"
				+ "SELECT DISTINCT   \n"
				+ "    dd.ORDER_NO AS orderno,   \n"
				+ "    ISNULL(LEFT(d.MATERIAL, 6), dd.STYLE) AS style,   \n"
				+ "    ISNULL(LEFT(d.MATERIAL, 10), dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR) AS items,   \n"
				+ "    dd.REQ_QTY AS req_qty,   \n"
				+ "    CASE  \n"
				+ "        WHEN ISNULL(d.CUM_CF_QTY, 0) = 0 THEN 0  \n"
				+ "        ELSE ISNULL(dd.REQ_QTY, 0) - ISNULL(d.CUM_CF_QTY, 0)  \n"
				+ "    END AS cf_qty,   \n"
				+ "    CAST(0 AS INT) AS discount_rate,    \n"
				+ "    ROW_NUMBER() OVER (\n"
				+ "        PARTITION BY dd.ORDER_NO,LEFT(d.MATERIAL, 10), dd.PRICE_INCVAT   \n"
				+ "        ORDER BY dd.ORDER_NO   \n"
				+ "    ) AS row_no,   \n"
				+ "    CASE   \n"
				+ "        WHEN h.billing_date IS NULL THEN '-'   \n"
				+ "        ELSE FORMAT(CONVERT(DATE, h.billing_date, 103), 'dd.MM.yyyy')   \n"
				+ "    END AS billing_date,   \n"
				+ "    dd.PRICE_INCVAT AS price,   \n"
				+ "    dd.PRICE_EXCVAT AS price_excvat,   \n"
				+ "    CAST(0 AS DECIMAL(18, 2)) AS ex_amount,   \n"
				+ "    CAST(0 AS DECIMAL(18, 2)) AS ex_discount,   \n"
				+ "    CAST(0 AS DECIMAL(18, 2)) AS ex_net,   \n"
				+ "    CAST(0 AS DECIMAL(18, 2)) AS vat,   \n"
				+ "    CAST(0 AS DECIMAL(18, 2)) AS total_amount\n"
				+ "FROM cosmy_online.dbo.cmy_demand_order_d dd\n"
				+ "INNER JOIN ItemSummary s\n"
				+ "    ON dd.ORDER_NO = s.ORDER_NO\n"
				+ "    AND dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR = s.item_code\n"
				+ "INNER JOIN cosmy_online.dbo.cmy_demand_order_h dh \n"
				+ "    ON dd.ORDER_NO = dh.ORDER_NO\n"
				+ "LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_d d \n"
				+ "    ON d.order_no = dd.order_no\n"
				+ "    AND LEFT(d.MATERIAL, 10) = dd.STYLE + dd.CUP_SAP + dd.SIZE_SAP + dd.COLOR\n"
				+ "LEFT JOIN cosmy_online.dbo.cm_sap_sales_order_h h \n"
				+ "    ON d.ORDER_NO = h.ORDER_NO   \n"
				+ "    AND d.SALES_NUMBER = h.SALES_ORDER_NO\n"
				+ "LEFT JOIN cosmy_online.dbo.cm_mas_prodgrp_code pc \n"
				+ "    ON LEFT(d.MATERIAL, 3) = pc.PRODGRP_CODE   \n"
				+ "LEFT JOIN cosmy_online.dbo.cm_mas_business mb \n"
				+ "    ON pc.BUS_NAME = mb.BUS_NAME;";

		List<Object> params = new ArrayList<>();
		params.add(orderno);
		List<OrderNoPrintQuotationReportDTO> response = new ArrayList<>();

		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<>(OrderNoPrintQuotationReportDTO.class),
					params.toArray());
			System.out.println(" executing query: " + response);
		} catch (DataAccessException e) {
			System.out.println("Error executing query: " + e.getMessage());
		}

		return response;
	}

	@Override
	public Integer findOrderStockShortage(String orderNo) {
	    String sSql = "SELECT COUNT(*) " +
	                  "FROM LOG_STEP_DATA " +
	                  "LEFT JOIN CMY_DEMAND_ORDER_H ON CMY_DEMAND_ORDER_H.ORDER_ID = LOG_STEP_DATA.ORDER_ID " +
	                  "WHERE CMY_DEMAND_ORDER_H.ORDER_NO = ? AND LOG_STEP_DATA.STEP_ID = '39'";

	    try {
	        Integer count = jdbcTemplate.queryForObject(sSql, Integer.class, orderNo);
	        Integer response = (count != null && count > 0) ? 1 : 0;
	        return response;
	    } catch (DataAccessException e) {
	        System.out.println("Error executing query: " + e.getMessage());
	        return 0;
	    }
	}

}
