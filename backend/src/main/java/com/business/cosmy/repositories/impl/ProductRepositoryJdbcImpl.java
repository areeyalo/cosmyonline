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

import com.business.cosmy.dto.ProductColorDTO;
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
	public StockDTO findCheckStock(String productName, String colorCode, String cupSap, String sizeSap) {
		String sSql = " WITH StockData AS ( "
				+ "SELECT * FROM VIEW_PRODUCT_MASTER "
				+ "WHERE PRODUCT_NAME = ? "
				+ "AND COLOR_SAP = ? "
				+ "AND CUP_SAP = ? "
				+ "AND SIZE_SAP = ? ), "
				+ "DemandData AS ( "
				+ "SELECT * FROM VIEW_PRODUCT_STOCKS_ALL "
				+ "WHERE LEFT(ITEM_CODE,6) = ? "
				+ "AND SUBSTRING(ITEM_CODE ,9 ,2) = ? "
				+ "AND SUBSTRING(ITEM_CODE ,7 ,1) = ? "
				+ "AND SUBSTRING(ITEM_CODE ,8 ,1) = ? ) "
				+ "SELECT Stock.*, COALESCE(Demand.LEFT_QTY, 0) AS LEFT_QTY "
				+ "FROM StockData Stock "
				+ "LEFT JOIN DemandData Demand "
				+ "ON Demand.ITEM_CODE = Stock.ITEM_CODE ";

		StockDTO response = new StockDTO();
		try {
			response = primaryJdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(StockDTO.class),
                    new Object[] {
                    		productName, colorCode, cupSap, sizeSap,
                    		productName, colorCode, cupSap, sizeSap
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	@Override
	public List<ProductColorDTO> findColorProductMaster(BigInteger productId) {
		String sSql = " SELECT PRODUCT_NAME, COLOR_SAP FROM VIEW_PRODUCT_MASTER WHERE PRODUCT_ID = ? GROUP BY PRODUCT_NAME, COLOR_SAP ";

		List<ProductColorDTO> response = new ArrayList<>();
		try {
			response = primaryJdbcTemplate.query(sSql, new BeanPropertyRowMapper<ProductColorDTO>(ProductColorDTO.class),
					new Object[] {
							productId
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}


	@Override
	public List<StockDTO> findTotalStock(BigInteger productId, String colorCode) {
		String sSql = " WITH StockData AS ( "
				+ "SELECT * FROM VIEW_PRODUCT_MASTER WHERE PRODUCT_ID = ? "
				+ "AND COLOR_SAP = ? ), "
				+ "DemandData AS ( "
				+ "SELECT VIEW_PRODUCT_STOCKS_ALL.* FROM VIEW_PRODUCT_STOCKS_ALL "
				+ "INNER JOIN CM_MAS_PRODUCTS ON CM_MAS_PRODUCTS.PRODUCT_NAME = LEFT(ITEM_CODE,6) "
				+ "WHERE CM_MAS_PRODUCTS.PRODUCT_ID = ? "
				+ "AND SUBSTRING(ITEM_CODE ,9 ,2) = ? ) "
				+ "SELECT Stock.*, Stock.PRICE_EXCVAT AS priceExcVat, Stock.PRICE_INCVAT AS priceIncVat, COALESCE(Demand.LEFT_QTY, 0) AS LEFT_QTY "
				+ "FROM StockData Stock "
				+ "LEFT JOIN DemandData Demand "
				+ "ON Demand.ITEM_CODE = Stock.ITEM_CODE ";

		List<StockDTO> response = new ArrayList<>();
		try {
			response = primaryJdbcTemplate.query(sSql, new BeanPropertyRowMapper<StockDTO>(StockDTO.class),
					new Object[] {
							productId, colorCode , productId, colorCode
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	
}
