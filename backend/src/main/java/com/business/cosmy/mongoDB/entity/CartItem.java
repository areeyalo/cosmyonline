package com.business.cosmy.mongoDB.entity;

import lombok.Data;

@Data
public class CartItem {

	private Integer seqNo;
    private String cup;
    private String size;
    private String cupSap;
    private String sizeSap;
    private Integer reqQty;
    private Double price;
    private Double priceIncVat;

}
