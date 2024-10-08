package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.Company;

public interface CompanyRepository extends JpaRepository<Company,Integer>{

	Company findByCompanyId(Integer companyId);
}
