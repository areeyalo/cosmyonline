package com.business.cosmy.repositories.jdbc;

import java.math.BigInteger;
import java.util.List;

import com.business.cosmy.dto.ProductCupsizeDTO;

public interface ProductRepositoryJdbc {
	
	List<ProductCupsizeDTO> findByProductId(BigInteger productId);
}
