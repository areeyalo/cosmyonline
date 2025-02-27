package com.business.cosmy.dto.payload.response;

import java.time.LocalDateTime;
import java.util.List;

import com.business.cosmy.entity.OrderShippingAddress;
import com.business.cosmy.mongoDB.entity.Product;

import lombok.Data;

@Data
public class OrderResponse {
     
	private String status;
	private Integer customerId;
	private String custName;
	private String custSurname;
	private String custPhone;
	private String orderNo;
	private LocalDateTime  createDate;
	List<Product> products;
	OrderShippingAddress shipAddress;
	private String message;
	private LocalDateTime errorTime;
	private LocalDateTime startTime;
	private LocalDateTime endTime;
	private String companyName;
}
