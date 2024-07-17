package com.business.cosmy.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Table(name = "CM_LOCATION")
@Data
public class Location {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name="LOCATION_ID")
	private Integer id;
	
	@Column(name="CUST_ID")
	private Integer custId;
	
	@Column(name="LOCATION_NAME")
	private String locationName;
	
	@Column(name="LOCATION_DESC")
	private String locationDesc;
	
	@Column(name="PHONE")
	private String phone;
}
