package com.business.cosmy.dto;

import java.sql.Date;

public class ItemSkuDTO {

    private Long itemId;
    private String itemSku;
    private String itemStyle;
    private String itemSite;
    private Integer stockQty;
    private Date createdOn;
    private String flagDel;
    public Long getItemId() {
        return itemId;
    }
    public void setItemId(Long itemId) {
        this.itemId = itemId;
    }
    public String getItemSku() {
        return itemSku;
    }
    public void setItemSku(String itemSku) {
        this.itemSku = itemSku;
    }
    public String getItemStyle() {
        return itemStyle;
    }
    public void setItemStyle(String itemStyle) {
        this.itemStyle = itemStyle;
    }
    public String getItemSite() {
        return itemSite;
    }
    public void setItemSite(String itemSite) {
        this.itemSite = itemSite;
    }
    public Integer getStockQty() {
        return stockQty;
    }
    public void setStockQty(Integer stockQty) {
        this.stockQty = stockQty;
    }
    public Date getCreatedOn() {
        return createdOn;
    }
    public void setCreatedOn(Date createdOn) {
        this.createdOn = createdOn;
    }
    public String getFlagDel() {
        return flagDel;
    }
    public void setFlagDel(String flagDel) {
        this.flagDel = flagDel;
    }

    
}
