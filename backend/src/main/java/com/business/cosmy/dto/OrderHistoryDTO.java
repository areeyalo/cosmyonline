package com.business.cosmy.dto;

import java.math.BigDecimal;
import lombok.Data;

@Data
public class OrderHistoryDTO {
    private String custId;
    private String orderNo;
    private String companyName;
    private String custNameEn;
    private String custName;
    //private String createdDate;
    private String orderDate;
    private BigDecimal amount;
    private Integer totalQTY;
    private Integer stepId;
    private Integer stepId_group;
    private String stepId_group_name;
    private Integer show_stepId_group;
    private Integer stockShortage;

}
