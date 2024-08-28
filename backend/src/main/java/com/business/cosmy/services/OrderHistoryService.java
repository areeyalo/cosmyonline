
package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

@Service
public class OrderHistoryService {

    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;

    public List<OrderHistoryDTO> findByCustomerId(Integer custId, String companyCode) { //แก้ตรงนี้ไป จาก sting-> integer
        return orderHistoryRepositoryjdbc.findByCustomerId(custId,companyCode);
    }
}

//หลัก
// package com.business.cosmy.services;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.business.cosmy.dto.OrderHistoryDTO;
// import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;

// @Service
// public class OrderHistoryService {

//     @Autowired
//     private OrderHistoryRepositoryJdbc orderHistoryRepositoryjdbc;

//     public List<OrderHistoryDTO> findByCustomerId(Integer custId) { //แก้ตรงนี้ไป จาก sting-> integer
//         return orderHistoryRepositoryjdbc.findByCustomerId(custId);
//     }
// }