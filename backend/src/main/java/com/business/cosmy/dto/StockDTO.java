package com.business.cosmy.dto;

import java.math.BigInteger;

import lombok.Data;

@Data
public class StockDTO {
	
	private Integer productId;
	private String productName;
	private BigInteger cupSizeId;
	private String cup;
	private String cupSap;
	private String size;
	private String sizeSap;
	private String colorSap;
	private String itemCode;
	private Integer stockQtyBgk5; 
	private Integer leftQty;
	private double priceExcVat;
	private double priceIncVat;

}
