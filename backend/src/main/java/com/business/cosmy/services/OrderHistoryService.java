package com.business.cosmy.services;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

import com.business.cosmy.dto.StepIdGroupDTO;
@Service
public class OrderHistoryService {

    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;

    public Page<OrderHistoryDTO> findByCustomerId(Integer pageNo, Integer pageSize, String sortBy, String search, Integer custId, Integer companyId, String startDate, String endDate, Integer filterId_group) { 
        Sort sort = Sort.by(Sort.Direction.ASC, "companyName");
	    Pageable paging = PageRequest.of(pageNo, pageSize, sort);
        Page<OrderHistoryDTO> result = orderHistoryRepositoryjdbc.findByCustomerId(paging, search, custId, companyId, startDate, endDate, filterId_group);
    return result;
    }

    public int getOrderCount(Integer custId) { 
        return orderHistoryRepositoryjdbc.getOrderCount(custId);
    }

    public List<StepIdGroupDTO> getStepIdGroup () {
        return orderHistoryRepositoryjdbc.getStepIdGroup();
    }
}
