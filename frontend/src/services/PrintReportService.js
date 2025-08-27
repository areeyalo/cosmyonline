import api from "./api";

const downloadQuotationReport = async (orderno) => {
  return await api.get(`/api/print/report/printQuotationReport/orderno/${orderno}`, {
    responseType: "blob",
  });
};

const downloadQuotationReportNoItem = async (orderno) => {
  return await api.get(`/api/print/report/printQuotationReportNoItem/orderno/${orderno}`, {
    responseType: "blob",
  });
};

const PrintReportService = {
    downloadQuotationReport,
    downloadQuotationReportNoItem

}

export default PrintReportService;