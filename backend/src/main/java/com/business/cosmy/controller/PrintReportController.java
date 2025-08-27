package com.business.cosmy.controller;

import java.io.IOException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.services.PrintReportService;

import jakarta.servlet.http.HttpServletResponse;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/print/report")
public class PrintReportController {

	@Autowired
	PrintReportService printReportSerivce;
	
	@GetMapping("/printQuotationReport/orderno/{orderno}")
	public void exportprintQuotationReport(
			HttpServletResponse response,
			@PathVariable String orderno) {
		try {
			response.setContentType("application/pdf");
			String headerKey = "Content-Disposition";
			String headerValue = "attachment; filename=PrintQuotationReport" + orderno + ".pdf";
			response.setHeader(headerKey, headerValue);

			printReportSerivce.generateQuotationReport(response, orderno);

		} catch (Exception e) { 
			e.printStackTrace(); 
		
			try {
				response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
						"Error generating report: " + e.getMessage());
			} catch (IOException ioException) {
				ioException.printStackTrace();
			}
		}
	}
	@GetMapping("/printQuotationReportNoItem/orderno/{orderno}")
	public void exportprintQuotationReportNoItem (
			HttpServletResponse response,
			@PathVariable String orderno) {
		try {
			response.setContentType("application/pdf");
			String headerKey = "Content-Disposition";
			String headerValue = "attachment; filename=PrintQuotationReport" + orderno + ".pdf";
			response.setHeader(headerKey, headerValue);

			printReportSerivce.generateQuotationReportNoItem(response, orderno);

		} catch (Exception e) { 
			e.printStackTrace(); 
		
			try {
				response.sendError(HttpServletResponse.SC_INTERNAL_SERVER_ERROR,
						"Error generating report: " + e.getMessage());
			} catch (IOException ioException) {
				ioException.printStackTrace();
			}
		}
	}
}
