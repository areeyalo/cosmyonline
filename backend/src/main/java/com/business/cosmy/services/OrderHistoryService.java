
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

@Service
public class OrderHistoryService {

    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;

    // public List<OrderHistoryDTO> findByCustomerId(Integer custId, Integer companyId) { //แก้ตรงนี้ไป จาก sting-> integer
    //     return orderHistoryRepositoryjdbc.findByCustomerId(custId, companyId);
    // }

    public Page<OrderHistoryDTO> findByCustomerId(Integer pageNo, Integer pageSize, String sortBy, String search, Integer custId, Integer companyId, String startDate, String endDate) { //แก้ตรงนี้ไป จาก sting-> integer
        System.out.println("Query Params - customerId: " + custId + ", companyId: " + companyId + ", Search: " + search);
        Sort sort = Sort.by(Sort.Direction.ASC, "companyName");
	    Pageable paging = PageRequest.of(pageNo, pageSize, sort);
        
        //return orderHistoryRepositoryjdbc.findByCustomerId(paging, search, custId, companyId);
        Page<OrderHistoryDTO> result = orderHistoryRepositoryjdbc.findByCustomerId(paging, search, custId, companyId, startDate, endDate);
    System.out.println("Query Result: " + result.getContent());
    return result;
    }

    public int getOrderCount(Integer custId, Integer companyId) { 
        return orderHistoryRepositoryjdbc.getOrderCount(custId, companyId);
    }

    // public Page<OrderHistoryDTO> findAll(Integer pageNo, Integer pageSize, String sortBy, String search) {
    //     Sort sort = Sort.by(Sort.Direction.ASC, "customerId");
	//     Pageable paging = PageRequest.of(pageNo, pageSize, sort);
    //     return orderHistoryRepositoryjdbc.findAll(paging, search);
    // }
}
