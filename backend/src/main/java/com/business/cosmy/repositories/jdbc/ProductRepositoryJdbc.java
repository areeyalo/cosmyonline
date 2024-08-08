package com.business.cosmy.repositories.jdbc;

import java.math.BigInteger;
import java.util.List;

import com.business.cosmy.dto.ProductCupsizeDTO;

public interface ProductRepositoryJdbc {
	
	List<ProductCupsizeDTO> findByProductIdAndColorCode(BigInteger productId,String colorCode);
	
	ProductCupsizeDTO findByProductIdAndColorCodeAndCupAndSize(BigInteger productId, String colorCode, String cup, String size);
}
