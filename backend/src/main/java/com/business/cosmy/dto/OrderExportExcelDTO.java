package com.business.cosmy.dto;

import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
public class OrderExportExcelDTO {
    @JsonProperty("orderno")
    private String orderno;


     @JsonProperty("style")
    private String style;

    @JsonProperty("items")
    private String items;


     @JsonProperty("total_cf_qty")
    private Integer total_cf_qty;


     @JsonProperty("billing_date")
    private String billing_date;

    @JsonProperty("price")
    private BigDecimal price;

     @JsonProperty("price_incvat")
    private BigDecimal price_incvat;

    @JsonProperty("price_excvat")
    private BigDecimal price_excvat;

    @JsonProperty("vat")
    private BigDecimal vat;

}
