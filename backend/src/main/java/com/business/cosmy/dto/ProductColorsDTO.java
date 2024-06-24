package com.business.cosmy.dto;

import java.math.BigInteger;

import lombok.Data;

@Data
public class ProductColorsDTO {
    private BigInteger colorId;
    private BigInteger cupSizeId;
    private String colorCode;
    private String colorSap;
    private String colorDesc;
    private String hexColorCode;
    private String flagDel;
}
