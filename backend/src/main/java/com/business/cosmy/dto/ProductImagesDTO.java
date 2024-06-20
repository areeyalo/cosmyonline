package com.business.cosmy.dto;

import java.math.BigInteger;


import lombok.Data;

@Data
public class ProductImagesDTO {

    private BigInteger imageId;
    //private BigInteger productId;
    private Integer imageNo;
    private String fileName;
    private String filePath;
    private String flagDel;

}
