package com.business.cosmy.entity;

import java.math.BigInteger;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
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
	    
	    @Column(name="STOCK_QTY")
		private Integer stockQty;
	    
	    @Column(name="DISC_SEQ_NO")
		private Integer discSeqNo;
	    
	    @Column(name="SHORT_STATUS")
		private String shortStatus;
	    
	    @Column(name="SHORT_QTY")
		private Integer shortQty;
	   
	    @Column(name="PRODUCT_ID")
	    private BigInteger productId;
	    
	    @Column(name="CHECK_STOCK_BY")
		private String checkStockBy;
	   
	    @Column(name="CHECK_STOCK_ON")
	    private Date checkStockOn;
	    
	    @Column(name="PRICE_EXCVAT")
		private Double priceExcVat;
	   
	    @Column(name="ORDER_AMT_EXCVAT")
	    private Double orderAmtExcvat;
	    
	    @Column(name="PRICE_INCVAT")
	    private Double priceIncVat;
	    
	    @Column(name="ORDER_AMT_INCVAT")
	    private Double orderAmtIncVat;
	    
	    @Column(name="CUP_SAP")
		private String cupSap;
	    
	    @Column(name="SIZE_SAP")
		private String sizeSap;
	   
}
