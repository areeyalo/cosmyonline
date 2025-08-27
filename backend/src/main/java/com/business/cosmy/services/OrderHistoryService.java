package com.business.cosmy.services;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;
import com.business.cosmy.repositories.jdbc.ReportRepositoryJdbc;
import com.business.cosmy.dto.StepIdGroupDTO;
@Service
public class OrderHistoryService {

    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;
    
    @Autowired
    private ReportRepositoryJdbc reportRepositoryJdbc;

    public Page<OrderHistoryDTO> findByCustomerId(Integer pageNo, Integer pageSize, String sortBy, String search, Integer custId, Integer companyId, String startDate, String endDate, Integer filterId_group) { 
        //Sort sort = Sort.by(Sort.Direction.ASC, "companyName");
        Sort sort;
    if (sortBy == null || sortBy.isEmpty()) {
        sort = Sort.by(Sort.Order.desc("orderDate")).and(Sort.by(Sort.Order.asc("stepId_group")));
    } else {
        List<Sort.Order> orders = Arrays.stream(sortBy.split(","))
            .map(field -> {
                switch (field.trim()) {
                    case "orderDate":
                        return Sort.Order.desc("orderDate"); 
                    case "stepId_group":
                        return Sort.Order.asc("stepId_group"); 
                    default:
                        throw new IllegalArgumentException("Invalid sort field: " + field);
                }
            })
            .collect(Collectors.toList());

        sort = Sort.by(orders);
    }
	    Pageable paging = PageRequest.of(pageNo, pageSize, sort);
        Page<OrderHistoryDTO> result = orderHistoryRepositoryjdbc.findByCustomerId(paging, search, custId, companyId, startDate, endDate, filterId_group);
        result.getContent().forEach(dto -> {
            Integer count = reportRepositoryJdbc.findOrderStockShortage(dto.getOrderNo());
            dto.setStockShortage(count);
        });
    return result;
    }

    public int getOrderCount(Integer custId) { 
        return orderHistoryRepositoryjdbc.getOrderCount(custId);
    }

    public List<StepIdGroupDTO> getStepIdGroup () {
        return orderHistoryRepositoryjdbc.getStepIdGroup();
    }
}
