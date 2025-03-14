package com.business.cosmy.secondEntity;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.Data;

@Data
@JsonInclude(JsonInclude.Include.NON_NULL)
public class TwcMaterialAllDTO {

    private String plant;
    private String itemCode;
    private String productCode;
    private String businessCode;
    private Date createDate;
    private Date firstSaleDate;
    private Integer saleNumDate;
    private double wholeSale;
    private double retailSale;
    private double aveRageSale;
    private double stdSale;
    private String matGroup;
    private String campaign;
    private String profitCenter;
    private String lastSaleDate;
    private Integer nonMoveNumDate;
    private double returnQty;
    private String barcode;
    private String baseUnit;
    private String onlineFlag;
    private String returnFlag;
    private Date timeStamp;
  
    private String colorCode;
}
