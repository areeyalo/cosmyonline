package com.business.cosmy.repositories.impl;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;

@Transactional
@Repository
public class ProductRepositoryJdbcImpl implements ProductRepositoryJdbc{
	
    private final JdbcTemplate primaryJdbcTemplate;

    @Autowired
    public ProductRepositoryJdbcImpl(@Qualifier("primaryJdbcTemplate") JdbcTemplate jdbcTemplate) {
        this.primaryJdbcTemplate = jdbcTemplate;
    }


	@Override
	public StockDTO findCheckStockBGK5(String productName, String colorCode, String cup, String size) {
		String sSql = " SELECT * FROM CM_ITEM_SKU "
				+ " WHERE ITEM_STYLE = ? AND ITEM_COLOR = ? AND ITEM_CUP = ? AND ITEM_SIZE = ? ";

		StockDTO response = new StockDTO();
		try {
			response = primaryJdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(StockDTO.class),
                    new Object[] {
                    		productName,colorCode,cup,size
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	@Override
	public List<ProductCupsizeDTO> findStockQtyCupSize(BigInteger productId, String colorCode) {
		String sSql = " WITH StockData AS ( "
				+ " SELECT CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, "
				+ " CL.COLOR_CODE AS ITEM_COLOR,IT.STOCK_QTY_BGK5, CS.PRICE "
				+ " FROM CM_MAS_PRODUCTS PD "
				+ " LEFT JOIN CM_PRODUCT_IMAGES CL ON PD.PRODUCT_ID = CL.PRODUCT_ID "
				+ " LEFT JOIN CM_MAS_CUP_SIZES CS ON PD.PRODUCT_ID = CS.PRODUCT_ID "
				+ " LEFT JOIN CM_ITEM_SKU IT ON PD.PRODUCT_NAME = IT.ITEM_STYLE "
				+ " AND CS.CUP_SAP = IT.ITEM_CUP AND CS.SIZE_SAP = IT.ITEM_SIZE "
				+ " AND CL.COLOR_CODE = IT.ITEM_COLOR "
				+ " WHERE PD.PRODUCT_ID = ? AND CL.COLOR_CODE = ? "
				+ " GROUP BY CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, "
				+ " CS.SIZE_SAP,CL.COLOR_CODE, IT.STOCK_QTY_BGK5, CS.PRICE ), "
				+ " DemandData AS ( "
				+ " SELECT D.[STYLE], CS.CUP, CS.CUP_SAP, CS.[SIZE], CS.SIZE_SAP, D.COLOR AS ITEM_COLOR, "
				+ " SUM(D.REQ_QTY) AS REQ_QTY_TOTAL "
				+ " FROM CMY_DEMAND_ORDER_D D "
				+ " LEFT JOIN CMY_DEMAND_ORDER_H H ON D.ORDER_NO = H.ORDER_NO "
				+ " LEFT JOIN CM_MAS_CUP_SIZES CS ON D.PRODUCT_ID = CS.PRODUCT_ID "
				+ " AND D.CUP = CS.CUP AND D.SIZE = CS.SIZE "
				+ " WHERE H.STEP_ID IN (10, 20, 50) AND D.PRODUCT_ID = ? AND D.COLOR = ? "
				+ " GROUP BY D.[STYLE], CS.CUP, CS.CUP_SAP, CS.[SIZE], CS.SIZE_SAP, D.COLOR ) "
				+ " SELECT S.CUP_SIZE_ID,S.PRODUCT_ID,S.CUP AS CUP, S.CUP_SAP,S.SIZE, S.SIZE_SAP, "
				+ " S.ITEM_COLOR AS COLOR_CODE, S.STOCK_QTY_BGK5,D.REQ_QTY_TOTAL, "
				+ " CASE WHEN S.STOCK_QTY_BGK5 - COALESCE(D.REQ_QTY_TOTAL, 0) < 0 THEN 0 "
				+ " ELSE S.STOCK_QTY_BGK5 - COALESCE(D.REQ_QTY_TOTAL, 0) "
				+ " END AS STOCK_QTY_TOTAL, S.PRICE "
				+ " FROM StockData S "
				+ " LEFT JOIN DemandData D ON S.CUP = D.CUP AND S.SIZE = D.[SIZE] AND S.ITEM_COLOR = D.ITEM_COLOR ";

		List<ProductCupsizeDTO> response = new ArrayList<>();
		try {
			response = primaryJdbcTemplate.query(sSql, new BeanPropertyRowMapper<ProductCupsizeDTO>(ProductCupsizeDTO.class),
					new Object[] {
							productId, colorCode, productId, colorCode
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	@Override
	public ProductCupsizeDTO findStockQtyCupSizeByProductIdAndColorCodeAndCupAndSize(BigInteger productId,
			String colorCode, String cup, String size) {
		String sSql = " WITH StockData AS ( "
				+ " SELECT CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, "
				+ " CL.COLOR_CODE AS ITEM_COLOR,IT.STOCK_QTY_BGK5, CS.PRICE "
				+ " FROM CM_MAS_PRODUCTS PD "
				+ " LEFT JOIN CM_MAS_COLORS CL ON PD.PRODUCT_ID = CL.PRODUCT_ID "
				+ " LEFT JOIN CM_MAS_CUP_SIZES CS ON PD.PRODUCT_ID = CS.PRODUCT_ID "
				+ " LEFT JOIN CM_ITEM_SKU IT ON PD.PRODUCT_NAME = IT.ITEM_STYLE "
				+ " AND CS.CUP_SAP = IT.ITEM_CUP AND CS.SIZE_SAP = IT.ITEM_SIZE "
				+ " AND CL.COLOR_CODE = IT.ITEM_COLOR "
				+ " WHERE PD.PRODUCT_ID = ? AND CL.COLOR_CODE = ? AND CS.CUP = ? AND CS.SIZE = ? "
				+ " GROUP BY CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, "
				+ " CS.SIZE_SAP,CL.COLOR_CODE, IT.STOCK_QTY_BGK5, CS.PRICE ), "
				+ " DemandData AS ( "
				+ " SELECT D.[STYLE], CS.CUP, CS.CUP_SAP, CS.[SIZE], CS.SIZE_SAP, D.COLOR AS ITEM_COLOR, "
				+ " SUM(D.REQ_QTY) AS REQ_QTY_TOTAL "
				+ " FROM CMY_DEMAND_ORDER_D D "
				+ " LEFT JOIN CMY_DEMAND_ORDER_H H ON D.ORDER_NO = H.ORDER_NO "
				+ " LEFT JOIN CM_MAS_CUP_SIZES CS ON D.PRODUCT_ID = CS.PRODUCT_ID "
				+ " AND D.CUP = CS.CUP AND D.SIZE = CS.SIZE "
				+ " WHERE H.STEP_ID IN (10, 20, 50) AND D.PRODUCT_ID = ? AND D.COLOR = ? AND D.CUP = ? AND D.SIZE = ? "
				+ " GROUP BY D.[STYLE], CS.CUP, CS.CUP_SAP, CS.[SIZE], CS.SIZE_SAP, D.COLOR ) "
				+ " SELECT S.CUP_SIZE_ID,S.PRODUCT_ID,S.CUP AS CUP, S.CUP_SAP,S.SIZE, S.SIZE_SAP, "
				+ " S.ITEM_COLOR AS COLOR_CODE, S.STOCK_QTY_BGK5,D.REQ_QTY_TOTAL, "
				+ " CASE WHEN S.STOCK_QTY_BGK5 - COALESCE(D.REQ_QTY_TOTAL, 0) < 0 THEN 0 "
				+ " ELSE S.STOCK_QTY_BGK5 - COALESCE(D.REQ_QTY_TOTAL, 0) "
				+ " END AS STOCK_QTY_TOTAL, S.PRICE "
				+ " FROM StockData S "
				+ " LEFT JOIN DemandData D ON S.CUP = D.CUP AND S.SIZE = D.[SIZE] AND S.ITEM_COLOR = D.ITEM_COLOR ";

		ProductCupsizeDTO response = new ProductCupsizeDTO();
		try {
			response = primaryJdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(ProductCupsizeDTO.class),
					new Object[] {
							productId, colorCode, cup, size, 
							productId, colorCode, cup, size
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	
}
