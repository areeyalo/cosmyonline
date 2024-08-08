package com.business.cosmy.repositories.jdbc;
import java.util.List;

import com.business.cosmy.dto.OrderHistoryDTO;

public interface OrderHistoryRepositoryJdbc {
    List<OrderHistoryDTO> findByCustomerId(Integer customerId);
}


// package com.business.cosmy.repositories.jdbc;
// import java.util.List;

// import com.business.cosmy.dto.OrderHistoryDTO;

// public interface OrderHistoryRepositoryJdbc {
//     List<OrderHistoryDTO> findByCustomerId(Integer customerId);
// }

// // public interface OrderHistoryRepositoryJdbc {
// //     List<OrderHistoryDTO> findByUsername(String username, String role);
// // }

