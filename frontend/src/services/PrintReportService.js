import axios from "axios";
const baseURL = process.env.REACT_APP_BASE_URL;


const PrintQuotationReport = (orderNo) => {
    return axios.get(`${baseURL}/api/print/report/quotation/orderno/${orderNo}`, {
    responseType: "blob",
  });
}

const PrintReportService = {
    PrintQuotationReport,

}

export default PrintReportService;