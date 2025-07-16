package com.business.cosmy.services;

import java.io.File;
import java.io.IOException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.ResourceUtils;

import com.business.cosmy.dto.PrintQuotationReportDTO;
import com.business.cosmy.repositories.jdbc.ReportRepositoryJdbc;

import jakarta.servlet.http.HttpServletResponse;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JasperCompileManager;
import net.sf.jasperreports.engine.JasperFillManager;
import net.sf.jasperreports.engine.JasperPrint;
import net.sf.jasperreports.engine.JasperReport;
import net.sf.jasperreports.engine.data.JRBeanCollectionDataSource;
import net.sf.jasperreports.engine.export.JRPdfExporter;
import net.sf.jasperreports.export.SimpleExporterInput;
import net.sf.jasperreports.export.SimpleOutputStreamExporterOutput;

@Service
public class PrintReportService {
	
	@Autowired
	ReportRepositoryJdbc reportRepositoryJdbc;
	
	public void generateQuotationReport(HttpServletResponse response, String orderno) throws JRException, IOException {
		JasperPrint jasperPrint = null; 
		try {
			// 1. Subreport 1 data and compile
			List<PrintQuotationReportDTO> subReportData1 = reportRepositoryJdbc
					.PrintQuotationReportByOrderNo(orderno);
			File subReportFile = ResourceUtils.getFile("classpath:QuotationDetailReport.jrxml");
			JasperReport subReport = JasperCompileManager.compileReport(subReportFile.getAbsolutePath());
			JRBeanCollectionDataSource subDataSource = new JRBeanCollectionDataSource(subReportData1);

			// 2. Subreport 2 data and compile
			List<PrintQuotationReportDTO> subReportData2 = reportRepositoryJdbc
					.PrintQuotationNoItemsReportByOrderNo(orderno);
			File subReportFile2 = ResourceUtils.getFile("classpath:QuotationDetailReport2.jrxml");
			JasperReport subReport2 = JasperCompileManager.compileReport(subReportFile2.getAbsolutePath());
			JRBeanCollectionDataSource subDataSource2 = new JRBeanCollectionDataSource(subReportData2);

			// 3. Main report data and compile
			List<PrintQuotationReportDTO> mainReportData = reportRepositoryJdbc
					.PrintQuotationPageReportByOrderNo(orderno);
			File mainReportFile = ResourceUtils.getFile("classpath:MainQuotationReport.jrxml");
			JasperReport mainReport = JasperCompileManager.compileReport(mainReportFile.getAbsolutePath());
			JRBeanCollectionDataSource mainDataSource = new JRBeanCollectionDataSource(mainReportData);

			// 4. Parameters
			Map<String, Object> parameters = new HashMap<>();
			parameters.put("subReport", subReport);
			parameters.put("subDatasource", subDataSource);
			parameters.put("subReport2", subReport2);
			parameters.put("subDatasource2", subDataSource2);
			parameters.put("orderno", orderno);
			parameters.put("net.sf.jasperreports.awt.ignore.missing.font", "true");
			parameters.put("net.sf.jasperreports.export.ignore.pagination", "true");
			parameters.put("net.sf.jasperreports.default.font.name", "TH SarabunPSK");
			
			 jasperPrint = JasperFillManager.fillReport(mainReport, parameters, mainDataSource);

			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(new SimpleExporterInput(jasperPrint));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(response.getOutputStream()));
			exporter.exportReport();
		
		} catch (IOException | JRException e) {
		
			e.printStackTrace(); 
			
			throw e; 
		}
	}

}
