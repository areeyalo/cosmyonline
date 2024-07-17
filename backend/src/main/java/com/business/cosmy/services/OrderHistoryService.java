package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.OrderHistory;
import com.business.cosmy.repositories.jdbc.OrderHistoryRepositoryJdbc;  // ตรงนี้

@Service
public class OrderHistoryService {
    
    @Autowired
    private OrderHistoryRepositoryJdbc orderHistoryRepository;  

    public List<OrderHistory> findByCustomerId(String CUST_ID) {
        return orderHistoryRepository.findByCustomerId(CUST_ID);  // ตรงนี้
    }

}


// package com.business.cosmy.services;

// import java.util.List;

// import org.springframework.beans.factory.annotation.Autowired;
// import org.springframework.stereotype.Service;

// import com.business.cosmy.entity.OrderHistory;
// import com.business.cosmy.repositories.OrderHistoryRepository;
// import com.business.cosmy.repositories.impl.OrderHistoryRepositoryJdbcImpl;

// @Service
// public class OrderHistoryService {
    
//     @Autowired
//     private OrderHistoryRepository orderHistoryRepository;

//     public List<OrderHistory> findByCustomerId(String CUST_ID) { //ติดปัญหาตรงนี้
//         return orderHistoryRepository.findByCustomerId(CUST_ID);
//     }

// }
