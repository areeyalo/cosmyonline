package com.business.cosmy.dto;

import lombok.Data;

@Data
public class StockDTO {
	
	private Integer itemId;
	private String itemCode;
	private String itemStyle;
	private String itemCup;
	private String itemSize;
	private String itemColor;
	private Integer stockQtyBgk5; 
}
