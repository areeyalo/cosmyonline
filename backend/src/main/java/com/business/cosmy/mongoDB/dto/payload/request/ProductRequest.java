package com.business.cosmy.mongoDB.dto.payload.request;

import java.math.BigInteger;
import java.util.List;

import lombok.Data;

@Data
public class ProductRequest {

    private BigInteger productId;
    List<ProductDetailRequest> productDetails;

}
