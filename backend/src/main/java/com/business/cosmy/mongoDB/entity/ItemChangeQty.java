package com.business.cosmy.mongoDB.entity;

import java.util.List;

import lombok.Data;

@Data
public class ItemChangeQty {

	private String color;
	private Integer productId;
	List<CartItem> items;
}
