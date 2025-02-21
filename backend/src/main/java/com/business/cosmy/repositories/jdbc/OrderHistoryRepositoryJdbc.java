package com.business.cosmy.repositories.jdbc;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.dto.StepIdGroupDTO;

public interface OrderHistoryRepositoryJdbc {
    Page<OrderHistoryDTO> findByCustomerId(Pageable pageable, String search, Integer customerId, Integer companyId, String startDate, String endDate, Integer filterId_group);
    int getOrderCount(Integer customerId);
    List<StepIdGroupDTO> getStepIdGroup();
}

