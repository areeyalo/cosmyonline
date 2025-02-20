package com.business.cosmy.dto;

import java.text.DecimalFormat;
import java.util.Date;

import lombok.Data;

@Data
public class DiscountProgressDTO {

    private String contractStart;
    private String contractEnd;
    private Integer postpone;
    private Integer currentQty;
    private Integer totalQty;
    private Double currentDiscountrate;
    private Double currentDiscountpercent;
}
