package com.business.cosmy.services;

import java.io.File;
import java.io.IOException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.ResourceUtils;

import com.business.cosmy.dto.OrderNoPrintQuotationReportDTO;
import com.business.cosmy.repositories.jdbc.ReportRepositoryJdbc;

import jakarta.servlet.http.HttpServletResponse;
import net.sf.jasperreports.engine.JRException;
import net.sf.jasperreports.engine.JRParameter;
import net.sf.jasperreports.engine.JREmptyDataSource;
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
		try {

			List<OrderNoPrintQuotationReportDTO> subReportData2 = reportRepositoryJdbc
					.PrintQuotationNoItemsReportByOrderNo(orderno);

			JasperPrint printDetail2 = null;
			int pageCountDetail2 = 0;

			if (subReportData2 != null && !subReportData2.isEmpty()) {
				File subReportFile2 = ResourceUtils.getFile("classpath:QuotationDetailReport2.jrxml");
				JasperReport report2 = JasperCompileManager.compileReport(subReportFile2.getAbsolutePath());
				JRBeanCollectionDataSource dataSource2 = new JRBeanCollectionDataSource(subReportData2);

				printDetail2 = JasperFillManager.fillReport(report2, new HashMap<>(), dataSource2);
				pageCountDetail2 = printDetail2.getPages().size();
			}

			List<OrderNoPrintQuotationReportDTO> subReportData1 = reportRepositoryJdbc
					.PrintQuotationReportByOrderNo(orderno);

			JasperPrint printDetail1 = null;
			int pageCountDetail1 = 0;

			if (subReportData1 != null && !subReportData1.isEmpty()) {
				File subReportFile1 = ResourceUtils.getFile("classpath:QuotationDetailReport.jrxml");
				JasperReport report1 = JasperCompileManager.compileReport(subReportFile1.getAbsolutePath());
				JRBeanCollectionDataSource dataSource1 = new JRBeanCollectionDataSource(subReportData1);

				Map<String, Object> paramsDetail1 = new HashMap<>();
				paramsDetail1.put("TotalPagesOfNextReport", pageCountDetail2);

				printDetail1 = JasperFillManager.fillReport(report1, paramsDetail1, dataSource1);
				pageCountDetail1 = printDetail1.getPages().size();
			}

			List<OrderNoPrintQuotationReportDTO> mainReportData = reportRepositoryJdbc
					.PrintQuotationPageReportByOrderNo(orderno);

			File mainReportFile = ResourceUtils.getFile("classpath:MainQuotationReport.jrxml");
			JasperReport mainReport = JasperCompileManager.compileReport(mainReportFile.getAbsolutePath());
			JRBeanCollectionDataSource mainDataSource = new JRBeanCollectionDataSource(mainReportData);

			JasperPrint printMain = JasperFillManager.fillReport(mainReport, new HashMap<>(), mainDataSource);

			if (printDetail2 != null) {
				Map<String, Object> paramsDetail2 = new HashMap<>();

				paramsDetail2.put("StartPageNumber", (printDetail1 != null ? pageCountDetail1 : 0) + 1);

				File subReportFile2 = ResourceUtils.getFile("classpath:QuotationDetailReport2.jrxml");
				JasperReport report2 = JasperCompileManager.compileReport(subReportFile2.getAbsolutePath());
				JRBeanCollectionDataSource dataSource2 = new JRBeanCollectionDataSource(subReportData2);

				printDetail2 = JasperFillManager.fillReport(report2, paramsDetail2, dataSource2);
			}

			List<JasperPrint> allReports = new ArrayList<>();
			allReports.add(printMain);

			if (printDetail1 != null) {
				allReports.add(printDetail1);
			}

			if (printDetail2 != null) {
				allReports.add(printDetail2);
			}

			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(SimpleExporterInput.getInstance(allReports));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(response.getOutputStream()));
			exporter.exportReport();

		} catch (IOException | JRException e) {
			e.printStackTrace();
			throw e;
		}
	}

	public void generateQuotationReportNoItem(HttpServletResponse response, String orderno)
			throws JRException, IOException {
		try {

			File mainReportFile = ResourceUtils.getFile("classpath:MainQuotationNoItemReport.jrxml");
			JasperReport mainReport = JasperCompileManager.compileReport(mainReportFile.getAbsolutePath());

			JasperPrint printMain = JasperFillManager.fillReport(mainReport, new HashMap<>(), new JREmptyDataSource());

			List<OrderNoPrintQuotationReportDTO> subReportData2 = reportRepositoryJdbc
					.PrintQuotationNoItemsReportByOrderNo(orderno);

			JasperPrint printDetail2 = null;
			if (subReportData2 != null && !subReportData2.isEmpty()) {
				Map<String, Object> paramsDetail2 = new HashMap<>();
				paramsDetail2.put(JRParameter.IS_IGNORE_PAGINATION, false);
				paramsDetail2.put("StartPageNumber", 1);

				File subReportFile2 = ResourceUtils.getFile("classpath:QuotationDetailReport2.jrxml");
				JasperReport report2 = JasperCompileManager.compileReport(subReportFile2.getAbsolutePath());
				JRBeanCollectionDataSource dataSource2 = new JRBeanCollectionDataSource(subReportData2);

				printDetail2 = JasperFillManager.fillReport(report2, paramsDetail2, dataSource2);
			}

			List<JasperPrint> allReports = new ArrayList<>();
			allReports.add(printMain);
			if (printDetail2 != null) {
				allReports.add(printDetail2);
			}

			response.setContentType("application/pdf");
			JRPdfExporter exporter = new JRPdfExporter();
			exporter.setExporterInput(SimpleExporterInput.getInstance(allReports));
			exporter.setExporterOutput(new SimpleOutputStreamExporterOutput(response.getOutputStream()));
			exporter.exportReport();

		} catch (IOException | JRException e) {
			e.printStackTrace();
			throw e;
		}
	}

}
