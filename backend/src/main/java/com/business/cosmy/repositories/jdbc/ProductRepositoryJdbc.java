package com.business.cosmy.repositories.jdbc;

import java.math.BigInteger;
import java.util.List;

import com.business.cosmy.dto.ProductColorDTO;
import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;

public interface ProductRepositoryJdbc {
	
	StockDTO findCheckStock(String productName, String colorCode, String cupSap, String sizeSap);
	
	List<StockDTO> findTotalStock(BigInteger productId, String colorCode);
	
	List<ProductColorDTO> findColorProductMaster(BigInteger productId);
}
