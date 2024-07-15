package com.business.cosmy.mongoDB.dto.payload.request;

import java.util.List;

import lombok.Data;

@Data
public class ProductDetailRequest {
	
    private String color;
    List<ItemRequest> items;
}
