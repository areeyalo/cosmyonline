package com.business.cosmy.dto;

import java.math.BigInteger;
import java.sql.Date;
import java.text.DecimalFormat;

import com.business.cosmy.entity.ProductImages;

public class ProductsDTO {
    private BigInteger productId;
    private String productName;
    private String productDesc;
    private DecimalFormat price;
    private Integer productGroupId;
    private Date createdOnDate;
    private String flagDel;
    private ProductImages productImages;
    
    public BigInteger getProductId() {
        return productId;
    }
    public void setProductId(BigInteger productId) {
        this.productId = productId;
    }
    public String getProductName() {
        return productName;
    }
    public void setProductName(String productName) {
        this.productName = productName;
    }
    public String getProductDesc() {
        return productDesc;
    }
    public void setProductDesc(String productDesc) {
        this.productDesc = productDesc;
    }
    public DecimalFormat getPrice() {
        return price;
    }
    public void setPrice(DecimalFormat price) {
        this.price = price;
    }
    public Integer getProductGroupId() {
        return productGroupId;
    }
    public void setProductGroupId(Integer productGroupId) {
        this.productGroupId = productGroupId;
    }
    public Date getCreatedOnDate() {
        return createdOnDate;
    }
    public void setCreatedOnDate(Date createdOnDate) {
        this.createdOnDate = createdOnDate;
    }
    public String getFlagDel() {
        return flagDel;
    }
    public void setFlagDel(String flagDel) {
        this.flagDel = flagDel;
    }
    public ProductImages getProductImages() {
        return productImages;
    }
    public void setProductImages(ProductImages productImages) {
        this.productImages = productImages;
    }

}
