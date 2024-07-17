package com.business.cosmy.repositories.jdbc;
import java.util.List;

import com.business.cosmy.entity.OrderHistory;



public interface OrderHistoryRepositoryJdbc {
    
    List<OrderHistory> findByCustomerId(String CUST_ID);
}
