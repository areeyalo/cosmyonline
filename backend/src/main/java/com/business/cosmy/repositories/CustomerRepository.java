package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.Customers;

public interface CustomerRepository extends JpaRepository<Customers, Integer>{
	
	Customers findByUsernameAndCompanyCode(String username, String companyCode);
}
