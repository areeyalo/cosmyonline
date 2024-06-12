package com.business.cosmy.dto;

public class ItemCategoryDTO {

    private Integer catId;
    private String catName;
    private String catDesc;
    private String flagDel;
    public Integer getCatId() {
        return catId;
    }
    public void setCatId(Integer catId) {
        this.catId = catId;
    }
    public String getCatName() {
        return catName;
    }
    public void setCatName(String catName) {
        this.catName = catName;
    }
    public String getCatDesc() {
        return catDesc;
    }
    public void setCatDesc(String catDesc) {
        this.catDesc = catDesc;
    }
    public String getFlagDel() {
        return flagDel;
    }
    public void setFlagDel(String flagDel) {
        this.flagDel = flagDel;
    }

    
}
