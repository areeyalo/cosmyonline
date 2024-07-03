package com.business.cosmy.mongoDB.entity;

import java.math.BigInteger;
import java.util.List;

import lombok.Data;

@Data
public class ProductDetail {
    
    private BigInteger productId;
    private String productName;
    private String color;
    private String filePath;
    private List<CartItem> items;
    
}
