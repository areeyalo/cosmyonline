package com.business.cosmy.repositories;

//import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;

import com.business.cosmy.entity.OrderHead;

//import com.business.cosmy.entity.Customers;

public interface OrderHeadRepository extends JpaRepository<OrderHead,Integer>{

	OrderHead findByOrderNoAndCustomerId(String orderNo, Integer customerId);

	OrderHead findByOrderNo(String orderNo);

	//Customers getOrderByRole(String role);

	//OrderHead findOrdersByRole(String role);
	// List<OrderHead> findOrdersByRole(String role);
}
