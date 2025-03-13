package com.business.cosmy.repositories.jdbc;

import java.math.BigInteger;
import java.util.List;

import com.business.cosmy.dto.ProductColorDTO;
import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;

public interface ProductRepositoryJdbc {
	
	StockDTO findCheckStockBGK5(String productName, String colorCode, String cup, String size);
	
	List<ProductCupsizeDTO> findStockQtyCupSize(BigInteger productId,String colorCode);
	
	ProductCupsizeDTO findStockQtyCupSizeByProductIdAndColorCodeAndCupAndSize(BigInteger productId, String colorCode, String cup, String size);
	
	List<ProductColorDTO> findProductMaster(BigInteger productId);
}
