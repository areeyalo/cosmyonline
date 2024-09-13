package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.OrderHead;


public interface OrderHeadRepository extends JpaRepository<OrderHead,Integer>{

	OrderHead findByOrderNoAndCustomerId(String orderNo, Integer customerId);

	OrderHead findByOrderNo(String orderNo);

}
