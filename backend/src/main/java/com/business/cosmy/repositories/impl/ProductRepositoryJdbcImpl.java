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
	public List<ProductCupsizeDTO> findByProductId(BigInteger productId) {
		String sSql = " SELECT CS.CUP_SIZE_ID ,CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CS.PRICE, "
				+ " CASE WHEN CS.STOCK_QTY - SUM(D.REQ_QTY) < 0 THEN 0  "
				+ " ELSE CS.STOCK_QTY - SUM(D.REQ_QTY) "
				+ " END AS STOCK_QTY_TOTAL "
				+ " FROM CMY_DEMAND_ORDER_D D "
				+ " INNER JOIN CMY_DEMAND_ORDER_H H ON D.ORDER_NO = H.ORDER_NO "
				+ " INNER JOIN CM_MAS_CUP_SIZES CS ON CS.PRODUCT_ID = D.PRODUCT_ID "
				+ " AND CS.CUP = D.CUP AND CS.SIZE = D.SIZE "
				+ " WHERE  D.PRODUCT_ID = ? AND H.STEP_ID IN (10,20) "
				+ " GROUP BY CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CS.PRICE, CS.STOCK_QTY ";

		List<ProductCupsizeDTO> response = new ArrayList<>();
		try {
			response = jdbcTemplate.query(sSql, new BeanPropertyRowMapper<ProductCupsizeDTO>(ProductCupsizeDTO.class),
					new Object[] {
							productId
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	@Override
	public ProductCupsizeDTO findByProductIdAndCupAndSize(BigInteger productId, String cup, String size) {
		String sSql = " SELECT CS.CUP_SIZE_ID ,CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CS.PRICE, "
				+ " CASE WHEN CS.STOCK_QTY - SUM(D.REQ_QTY) < 0 THEN 0  "
				+ " ELSE CS.STOCK_QTY - SUM(D.REQ_QTY) "
				+ " END AS STOCK_QTY_TOTAL "
				+ " FROM CMY_DEMAND_ORDER_D D "
				+ " INNER JOIN CMY_DEMAND_ORDER_H H ON D.ORDER_NO = H.ORDER_NO "
				+ " INNER JOIN CM_MAS_CUP_SIZES CS ON CS.PRODUCT_ID = D.PRODUCT_ID "
				+ " AND CS.CUP = D.CUP AND CS.SIZE = D.SIZE "
				+ " WHERE  D.PRODUCT_ID = ? AND D.CUP = ? AND D.SIZE = ? AND H.STEP_ID IN (10,20) "
				+ " GROUP BY CS.CUP_SIZE_ID, CS.PRODUCT_ID, CS.CUP, CS.CUP_SAP, CS.SIZE, CS.SIZE_SAP, CS.PRICE, CS.STOCK_QTY ";

		ProductCupsizeDTO response = new ProductCupsizeDTO();
		try {
			response = jdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(ProductCupsizeDTO.class),
                    new Object[] {
							productId,cup,size
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}
}
