import api from "./api";

const PrintQuotationReport = (orderNo) => {
    return api.get(`/api/print/report/quotation/orderno/${orderNo}`, {
    responseType: "blob",
  });
}

const PrintReportService = {
    PrintQuotationReport,

}

export default PrintReportService;