package com.business.cosmy.repositories.jdbc;
import java.util.List;

import com.business.cosmy.dto.OrderHistoryDTO;

public interface OrderHistoryRepositoryJdbc {
    List<OrderHistoryDTO> findByCustomerId(Integer customerId, String companyCode);
}





//หลัก
// package com.business.cosmy.repositories.jdbc;
// import java.util.List;

// import com.business.cosmy.dto.OrderHistoryDTO;

// public interface OrderHistoryRepositoryJdbc {
//     List<OrderHistoryDTO> findByCustomerId(Integer customerId);
// }



