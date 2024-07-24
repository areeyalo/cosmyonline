package com.business.cosmy.entity;

import java.math.BigInteger;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.IdClass;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
@Entity
@Table(name = "CMY_DEMAND_ORDER_D")
public class OrderDetail {
	
		@Id
		@GeneratedValue(strategy = GenerationType.IDENTITY)
	    @Column(name="D_ORDER_ID")
		private Integer dOrderId;
	    
	    @Column(name="ORDER_NO")
		private String orderNo;
	    
	    @Column(name="SEQ_NO")
		private Integer seqNo;
	    
	    @Column(name="STYLE")
		private String style;
	    
	    @Column(name="CUP")
		private String cup;
	    
	    @Column(name="SIZE")
		private String size;
	    
	    @Column(name="COLOR")
		private String color;
	    
	    @Column(name="REQ_QTY")
		private Integer reqQty;
	    
	    @Column(name="ORDER_QTY")
		private Integer orderQty;
	    
	    @Column(name="DISC_SEQ_NO")
		private Integer discSeqNo;
	    
	    @Column(name="SHORT_STATUS")
		private String shortStatus;
	    
	    @Column(name="SHORT_QTY")
		private Integer shortQty;
	   
	    @Column(name="PRODUCT_ID")
	    private BigInteger productId;
}
