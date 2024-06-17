package com.business.cosmy.dto;

import java.sql.Date;
import lombok.Data;

@Data
public class ItemSkuDTO {

    private Long itemId;
    private String itemSku;
    private String itemStyle;
    private String itemSite;
    private Integer stockQty;
    private Date createdOn;
    private String flagDel;
  
}
