package com.business.cosmy.dto.payload.response;

import java.util.Date;
import java.util.List;

import com.business.cosmy.mongoDB.entity.Product;

import lombok.Data;

@Data
public class OrderResponse {
     
	private String status;
	private Integer customerId;
	private String custName;
	private String custPhone;
	private String orderNo;
	private Date createDate;
	List<Product> products;
	
	 private String message;
	 private String errorTime;
	 private String startTime;
	 private String endTime;
}
