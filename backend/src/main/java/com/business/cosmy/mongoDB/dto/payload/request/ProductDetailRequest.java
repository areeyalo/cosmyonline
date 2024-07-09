package com.business.cosmy.mongoDB.dto.payload.request;

import java.math.BigInteger;
import java.util.List;

import lombok.Data;

@Data
public class ProductDetailRequest {

    private BigInteger productId;
    private String color;
    List<ItemRequest> items;

}
