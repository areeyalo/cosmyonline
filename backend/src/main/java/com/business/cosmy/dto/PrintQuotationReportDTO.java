package com.business.cosmy.dto;

import java.math.BigDecimal;

import lombok.Data;

@Data
public class PrintQuotationReportDTO {

	    private String orderno;
	    private String salesorderno;
	    private String ref_id;
	    private String bus_name;
	    private String bus_desc;
	    private String style;
	    private String items;
	    private Integer req_qty;
	    private Integer cf_qty;
	    private Integer total_cf_qty;
	    private Integer total_qty_discount;
	    private Integer discount_rate;
	    private Integer tot_qty;
	    private String billing_no;
	    private String billing_date;
	    private BigDecimal price;
	    private BigDecimal price_incvat;
	    private BigDecimal price_excvat;
	    private BigDecimal ex_amount;
	    private BigDecimal ex_discount;
	    private BigDecimal ex_net;
	    private BigDecimal vat;
	    private BigDecimal total_amount;
	    private BigDecimal amount_incvat;
}
