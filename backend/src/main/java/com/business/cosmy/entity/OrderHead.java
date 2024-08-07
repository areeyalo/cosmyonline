package com.business.cosmy.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Data
@Entity
@Table(name = "CMY_DEMAND_ORDER_H")
public class OrderHead {
    @Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="ORDER_ID")
	private Integer orderId;
    
    @Column(name="ORDER_NO")
	private String orderNo;
    
    @Column(name="ORDER_DATE")
	private LocalDateTime  orderDate;
    
    @Column(name="CUSTOMER_ID")
	private Integer customerId;
    
    @Column(name="FILE_NAME")
	private String fileName;
    
    @Column(name="CREATED_DATE")
	private LocalDateTime  createdDate;
    
    @Column(name="SEND_DATE")
	private LocalDateTime  sendDate;
    
    @Column(name="UPDATED_DATE")
	private LocalDateTime  updated;
    
    @Column(name="UPDATED_BY")
	private String updatedBy;
    
    @Column(name="STEP_ID")
	private Integer stepId;
    
    @Column(name="APPV_USER_ID")
	private String appvUserId;
    
    @Column(name="APPV_DATE")
	private LocalDateTime  appvDate;
    
    @Column(name="STATUS_ID")
	private String statusId;
    
    @Column(name="COMPANY_CODE")
    private String companyCode;
}
