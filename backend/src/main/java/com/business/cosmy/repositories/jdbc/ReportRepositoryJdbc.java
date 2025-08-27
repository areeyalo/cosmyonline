package com.business.cosmy.repositories.jdbc;

import java.util.List;

import com.business.cosmy.dto.OrderNoPrintQuotationReportDTO;

public interface ReportRepositoryJdbc {

	 List<OrderNoPrintQuotationReportDTO> PrintQuotationPageReportByOrderNo(String orderno);
	    
	 List<OrderNoPrintQuotationReportDTO> PrintQuotationReportByOrderNo(String orderno);
	     
	 List<OrderNoPrintQuotationReportDTO> PrintQuotationNoItemsReportByOrderNo(String orderno);
	 
	 Integer findOrderStockShortage(String orderNo);
}
