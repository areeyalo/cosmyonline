package com.business.cosmy.mongoDB.entity;

import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Document(collection = "carts")
public class Carts {
    
    @Id
    private String id;
 
    @NotNull
    private Integer customerId;
    
    @NotNull
    private String companyCode;

    @NotNull
    private String custName;
    
    @NotNull
    private String custSurname;
    
    @NotNull
    private String flagDel;
    
    @NotNull
    private String orderNo;
    
    private LocalDateTime  createDate;
    
    private List<Product> products;

    @NotNull
    private Integer stepId; //เพิ่มมา

}



// package com.business.cosmy.mongoDB.entity;

// import java.util.List;

// import org.springframework.data.annotation.Id;
// import org.springframework.data.mongodb.core.mapping.Document;

// import jakarta.validation.constraints.NotNull;
// import lombok.Data;

// @Data
// @Document(collection = "carts")
// public class Carts {
    
//     @Id
//     private String id;
 
//     @NotNull
//     private Integer customerId;

//     @NotNull
//     private String custName;

//     @NotNull
//     private String custPhone;
    
//     @NotNull
//     private String flagDel;
    
//     @NotNull
//     private String orderNo;
    
//     @NotNull
//     private String createDate;
    
//     private List<Product> products;

//     @NotNull
//     private Integer stepId; //เพิ่มมา

//     @NotNull
//     private String role; //เพิ่มมา

//     @NotNull
//     private String username; //เพิ่มมา

// }
