package com.business.cosmy.dto;

import java.math.BigInteger;
import java.text.DecimalFormat;
import java.util.Date;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor 
@NoArgsConstructor
public class ProductCupsizeDTO {
	
    private BigInteger cupSizeId;
    private BigInteger productId;
    private String cup;
    private String cupSap;
    private String size;
    private String sizeSap;
    private String colorCode;
    private Integer stockQtyBgk5;
    private Integer reqQtyTotal;
    private Integer stockQtyTotal;
    private double  price;
    
}
