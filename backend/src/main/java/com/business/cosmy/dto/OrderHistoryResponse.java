package com.business.cosmy.dto;

import java.util.List;

import lombok.Data;

@Data
public class OrderHistoryResponse {

	    public long  total;
	    public List<OrderHistoryDTO> orderHistoryList;
}
