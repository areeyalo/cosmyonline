package com.business.cosmy.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "CM_ORDER_SHIPPING_ADDRESS")
public class OrderShippingAddress {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="ORDER_SHIP_NO")
	private Integer orderShipNo;
	
	@Column(name="SHIP_NO")
	private Integer shipNo;
	
	@Column(name="ORDER_NO")
	private String orderNo;
	
	@Column(name="CUST_ID")
	private Integer custId;
	
	@Column(name="SHIP_ADDRESS")
	private String shipAddress;
	
	@Column(name="SHIP_DISTRICT")
	private String shipDistrict;
	
	@Column(name="SHIP_PROVINCE")
	private String shipProvince;
	
	@Column(name="SHIP_POSTCODE")
	private String shipPostcode;
	
	@Column(name="SHIP_PHONE")
	private String shipPhone;
	
}
