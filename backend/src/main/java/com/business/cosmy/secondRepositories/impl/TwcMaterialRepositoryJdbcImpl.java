package com.business.cosmy.secondRepositories.impl;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.BeanPropertyRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;
import com.business.cosmy.secondEntity.TwcMaterialAllDTO;
import com.business.cosmy.secondRepositories.jdbc.TwcMaterialRepositoryJdbc;

import jakarta.transaction.Transactional;

@Transactional
@Repository
public class TwcMaterialRepositoryJdbcImpl implements TwcMaterialRepositoryJdbc {

	private final JdbcTemplate secondaryJdbcTemplate;

	@Autowired
	public TwcMaterialRepositoryJdbcImpl(@Qualifier("secondaryJdbcTemplate") JdbcTemplate jdbcTemplate) {
		this.secondaryJdbcTemplate = jdbcTemplate;
	}

	@Override
	public Optional<TwcMaterialAllDTO> findMaterialByItemCodeAndCupAndSizeAndColor(String itemCode, String cup, String size,
			String color) {
		String sSql = " SELECT TOP (1)* FROM TWCMATERIAL_ALL "
				+ "WHERE LEFT(ITEM_CODE ,6) = ? "
				+ "AND SUBSTRING(ITEM_CODE ,7 ,1) = ? "
				+ "AND SUBSTRING(ITEM_CODE ,8 ,1) =  ? "
				+ "AND SUBSTRING(ITEM_CODE ,9 ,2) = ? "
				+ "AND SUBSTRING(ITEM_CODE , 12 , 1) IN ('0','1','2','3','4','5','6','7','8','9') "
				+ "ORDER BY FIRSTSALE_DATE DESC ";

		 try {
		        return Optional.ofNullable(
		            secondaryJdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(TwcMaterialAllDTO.class), 
		                itemCode, cup, size, color
		            )
		        );
		    } catch (DataAccessException e) {
		    	System.out.println(e);
		        return Optional.empty();
		    }
	}

	@Override
	public TwcMaterialAllDTO findMaterialByItemCode(String itemCode) {
		String sSql = " SELECT TOP (1)* FROM TWCMATERIAL_ALL "
				+ "WHERE LEFT(ITEM_CODE ,6) = ? "
				+ "AND SUBSTRING(ITEM_CODE , 12 , 1) IN ('0','1','2','3','4','5','6','7','8','9') "
				+ "ORDER BY FIRSTSALE_DATE DESC ";

		TwcMaterialAllDTO response = new TwcMaterialAllDTO();
		try {
			response = secondaryJdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(TwcMaterialAllDTO.class),
					new Object[] {
							itemCode
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

	@Override
	public TwcMaterialAllDTO findColorByItemCodeAndColorCode(String itemCode, String colorCode) {
		String sSql = " SELECT SUBSTRING(ITEM_CODE ,9 ,2) AS COLOR_CODE FROM TWCMATERIAL_ALL  "
				+ "WHERE LEFT(ITEM_CODE ,6) = ? "
				+ "AND SUBSTRING(ITEM_CODE ,9 ,2) = ? "
				+ "AND SUBSTRING(ITEM_CODE , 12 , 1) IN ('0','1','2','3','4','5','6','7','8','9') "
				+ "GROUP BY SUBSTRING(ITEM_CODE ,9 ,2) ";

		TwcMaterialAllDTO response = new TwcMaterialAllDTO();
		try {
			response = secondaryJdbcTemplate.queryForObject(sSql, new BeanPropertyRowMapper<>(TwcMaterialAllDTO.class),
					new Object[] {
							itemCode, colorCode
					});
		} catch (DataAccessException e) {
			System.out.println(e);
		}
		return response;
	}

}
