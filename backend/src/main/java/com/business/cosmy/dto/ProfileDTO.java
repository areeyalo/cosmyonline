package com.business.cosmy.dto;

import com.business.cosmy.entity.Company;
import com.business.cosmy.entity.ShippingAddress;

import lombok.Data;

@Data
public class ProfileDTO {

	    private Integer customerId;
	    private String email;
	    private String custName;
	    private String custSurname;
	    private Integer companyId;
	    private Company company;
	    private ShippingAddress shippingAddress;
	    

}
