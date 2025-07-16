package com.business.cosmy.repositories.jdbc;

import java.util.List;

import com.business.cosmy.dto.PrintQuotationReportDTO;

public interface ReportRepositoryJdbc {

	 List<PrintQuotationReportDTO> PrintQuotationPageReportByOrderNo(String orderno);
	    
	 List<PrintQuotationReportDTO> PrintQuotationReportByOrderNo(String orderno);
	     
	 List<PrintQuotationReportDTO> PrintQuotationNoItemsReportByOrderNo(String orderno);
}
