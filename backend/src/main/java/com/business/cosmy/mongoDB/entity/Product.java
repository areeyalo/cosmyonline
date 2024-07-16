package com.business.cosmy.mongoDB.entity;

import java.math.BigInteger;
import java.util.List;

import lombok.Data;

@Data
public class Product {
	
    private BigInteger productId;
    private String productName;
    List<ProductDetail> productDetails;
}
