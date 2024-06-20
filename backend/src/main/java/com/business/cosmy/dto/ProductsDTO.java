package com.business.cosmy.dto;

import java.math.BigInteger;
import java.sql.Date;
import java.text.DecimalFormat;

import com.business.cosmy.entity.ProductImages;

import lombok.Data;

@Data
public class ProductsDTO {
    private BigInteger productId;
    private String productName;
    private String productDesc;
    private DecimalFormat minPrice;
    private DecimalFormat maxPrice;
    private String currency;
    private String currencyCode;
    private Integer productGroupId;
    private Date createdOnDate;
    private String flagDel;
    private ProductImages productImages;

}
