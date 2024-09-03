// บอกว่ามีข้อมูลอะไรตอนรัน swagger
package com.business.cosmy.dto;

import java.math.BigDecimal;
import lombok.Data;

@Data
public class OrderHistoryDTO {
    private String custId;
    private String orderNo;
    private String companyName;
    private String custNameEn;
    private String createdDate;
    //private String productName;
    // private Integer reqQty;
    // private BigDecimal price;
    private BigDecimal amount;
    private Integer totalQTY;
    private Integer stepId;

}


// // บอกว่ามีข้อมูลอะไรตอนรัน swagger
// package com.business.cosmy.dto;

// import java.math.BigDecimal;
// import lombok.Data;

// @Data
// public class OrderHistoryDTO {
//     private String custId;
//     private String role;
//     private String orderNo;
//     private String createdDate;
//     private String productName;
//     private Integer reqQty;
//     private BigDecimal price;
//     private BigDecimal amount;
//     private Integer stepId;
//     private Integer totalQTY;

// }
