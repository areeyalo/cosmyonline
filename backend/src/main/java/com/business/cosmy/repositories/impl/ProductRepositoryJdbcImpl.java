package com.business.cosmy.repositories.impl;

import java.math.BigInteger;
import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.repositories.jdbc.ProductRepositoryJdbc;

@Transactional
@Repository
public class ProductRepositoryJdbcImpl implements ProductRepositoryJdbc{
	
 	@Autowired
    private final JdbcTemplate jdbcTemplate;

    @Autowired
    public ProductRepositoryJdbcImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

	@Override
	public List<ProductCupsizeDTO> findByProductIdAndColorCode(BigInteger productId, String colorCode) {
		String sSql = " SELECT CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP , CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CL.COLOR_CODE,  "
				+ " CASE WHEN IT.STOCK_QTY_BGK5 - SUM(D.REQ_QTY) < 0 THEN 0 "
				+ " ELSE IT.STOCK_QTY_BGK5 - SUM(D.REQ_QTY) "
				+ " END AS STOCK_QTY_TOTAL, "
				+ " CS.PRICE "
				+ " FROM CMY_DEMAND_ORDER_D D  "
				+ " INNER JOIN CMY_DEMAND_ORDER_H H ON D.ORDER_NO = H.ORDER_NO "
				+ " INNER JOIN CM_MAS_PRODUCTS PD ON D.PRODUCT_ID = PD.PRODUCT_ID "
				+ " INNER JOIN CM_MAS_CUP_SIZES CS ON PD.PRODUCT_ID = CS.PRODUCT_ID AND D.CUP = CS.CUP "
				+ " AND D.SIZE = CS.SIZE"
				+ " INNER JOIN CM_ITEM_SKU IT ON PD.PRODUCT_NAME = IT.ITEM_STYLE AND CS.CUP_SAP = IT.ITEM_CUP AND CS.SIZE_SAP = IT.ITEM_SIZE"
				+ " AND D.COLOR = IT.ITEM_COLOR "
				+ " INNER JOIN CM_MAS_COLORS CL ON PD.PRODUCT_ID = CL.PRODUCT_ID AND IT.ITEM_COLOR = CL.COLOR_CODE"
				+ " WHERE  D.PRODUCT_ID = ? AND CL.COLOR_CODE = ? AND H.STEP_ID IN (10,20) "
				+ " GROUP BY CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP , CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CL.COLOR_CODE, IT.STOCK_QTY_BGK5,CS.PRICE ";

		List<ProductCupsizeDTO> response = new ArrayList<>();
		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<ProductCupsizeDTO>(ProductCupsizeDTO.class),
					new Object[] {
							productId, colorCode
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	@Override
	public ProductCupsizeDTO findByProductIdAndColorCodeAndCupAndSize(BigInteger productId, String colorCode, String cup, String size) {
		String sSql = " SELECT CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP , CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CL.COLOR_CODE,  "
				+ " CASE WHEN IT.STOCK_QTY_BGK5 - SUM(D.REQ_QTY) < 0 THEN 0 "
				+ " ELSE IT.STOCK_QTY_BGK5 - SUM(D.REQ_QTY) "
				+ " END AS STOCK_QTY_TOTAL, "
				+ " CS.PRICE "
				+ " FROM CMY_DEMAND_ORDER_D D  "
				+ " INNER JOIN CMY_DEMAND_ORDER_H H ON D.ORDER_NO = H.ORDER_NO "
				+ " INNER JOIN CM_MAS_PRODUCTS PD ON D.PRODUCT_ID = PD.PRODUCT_ID "
				+ " INNER JOIN CM_MAS_CUP_SIZES CS ON PD.PRODUCT_ID = CS.PRODUCT_ID AND D.CUP = CS.CUP "
				+ " AND D.SIZE = CS.SIZE"
				+ " INNER JOIN CM_ITEM_SKU IT ON PD.PRODUCT_NAME = IT.ITEM_STYLE AND CS.CUP_SAP = IT.ITEM_CUP AND CS.SIZE_SAP = IT.ITEM_SIZE"
				+ " AND D.COLOR = IT.ITEM_COLOR "
				+ " INNER JOIN CM_MAS_COLORS CL ON PD.PRODUCT_ID = CL.PRODUCT_ID AND IT.ITEM_COLOR = CL.COLOR_CODE"
				+ " WHERE  D.PRODUCT_ID = ? AND CL.COLOR_CODE = ? AND D.CUP = ? AND D.SIZE = ? AND H.STEP_ID IN (10,20) "
				+ " GROUP BY CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP , CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CL.COLOR_CODE, IT.STOCK_QTY_BGK5,CS.PRICE ";

		ProductCupsizeDTO response = new ProductCupsizeDTO();
		try {
			response = jdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(ProductCupsizeDTO.class),
                    new Object[] {
							productId,colorCode,cup,size
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}
}
