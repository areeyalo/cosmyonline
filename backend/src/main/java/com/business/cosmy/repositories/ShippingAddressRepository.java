package com.business.cosmy.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.business.cosmy.entity.ShippingAddress;

public interface ShippingAddressRepository extends JpaRepository<ShippingAddress, Integer>{
	
	ShippingAddress findShippingAddressByShipNo(Integer shipNo);
	List<ShippingAddress> findShippingAddressByCompanyCodeAndDefaultAddressFlag(String companyCode, String defaultAddressFlag);
}
