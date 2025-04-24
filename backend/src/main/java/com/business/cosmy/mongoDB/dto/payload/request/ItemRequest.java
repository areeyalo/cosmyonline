package com.business.cosmy.mongoDB.dto.payload.request;

import lombok.Data;

@Data
public class ItemRequest {
    
	private Integer seqNo;
    private String cup;
    private String size;
    private Integer reqQty;
    private Double price;
    private Double priceIncVat;
}
