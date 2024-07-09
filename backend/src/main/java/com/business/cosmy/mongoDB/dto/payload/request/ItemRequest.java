package com.business.cosmy.mongoDB.dto.payload.request;

import lombok.Data;

@Data
public class ItemRequest {
    
    private String cup;
    private String size;
    private Integer reqQty;
}
