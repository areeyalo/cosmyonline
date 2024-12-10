package com.business.cosmy.repositories.jdbc;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.business.cosmy.dto.OrderHistoryDTO;

public interface OrderHistoryRepositoryJdbc {
    Page<OrderHistoryDTO> findByCustomerId(Pageable pageable, String search, Integer customerId, Integer companyId, String startDate, String endDate);
    int getOrderCount(Integer customerId);
}

