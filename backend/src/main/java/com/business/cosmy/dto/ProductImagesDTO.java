package com.business.cosmy.dto;

import java.math.BigInteger;

import com.business.cosmy.entity.Products;

public class ProductImagesDTO {

    private BigInteger imageId;
    //private BigInteger productId;
    private Integer imageNo;
    private String fileName;
    private String filePath;
    private String flagDel;

    
    public BigInteger getImageId() {
        return imageId;
    }
    public void setImageId(BigInteger imageId) {
        this.imageId = imageId;
    }
    public Integer getImageNo() {
        return imageNo;
    }
    public void setImageNo(Integer imageNo) {
        this.imageNo = imageNo;
    }
    public String getFileName() {
        return fileName;
    }
    public void setFileName(String fileName) {
        this.fileName = fileName;
    }
    public String getFilePath() {
        return filePath;
    }
    public void setFilePath(String filePath) {
        this.filePath = filePath;
    }
    public String getFlagDel() {
        return flagDel;
    }
    public void setFlagDel(String flagDel) {
        this.flagDel = flagDel;
    }





}
