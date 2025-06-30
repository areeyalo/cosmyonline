package com.business.cosmy.model;

import java.math.BigInteger;
import java.util.List;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.dto.StockDTO;

public class ProductCupSizeResult {
	
	public BigInteger productId;
	public List<StockDTO> cupSize;
}
