package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.OrderShippingAddress;

public interface OrderShippingAddressRepository extends JpaRepository<OrderShippingAddress, Integer>{
	
	OrderShippingAddress findByOrderNo(String orderNo);

}
