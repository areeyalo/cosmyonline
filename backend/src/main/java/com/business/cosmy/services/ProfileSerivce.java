package com.business.cosmy.services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.dto.DiscountProgressDTO;
import com.business.cosmy.dto.ProfileDTO;
import com.business.cosmy.entity.Company;
import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.ShippingAddress;
import com.business.cosmy.repositories.CompanyRepository;
import com.business.cosmy.repositories.CustomersRepository;
import com.business.cosmy.repositories.ShippingAddressRepository;
import com.business.cosmy.repositories.jdbc.ProfileRepositoryJdbc;
@Service
public class ProfileSerivce {
	 
	 @Autowired
	 private CustomersRepository customersRepository;
	 
	 @Autowired
	 private ShippingAddressRepository shippingAddressRepository;
	 
	 @Autowired
	 private CompanyRepository companyRepository;

	 
	 public ProfileDTO findProfileByCustomerId(Integer customerId) {
		    ProfileDTO profile = new ProfileDTO();
		    Optional<Customers> custOpt = customersRepository.findById(customerId);
		    
		    Customers cust = custOpt.orElseThrow(() -> new RuntimeException("Customer not found for ID: " + customerId));
		    profile.setCustomerId(cust.getId());
		    profile.setCompanyId(cust.getCompanyId());
		    profile.setCustName(cust.getCustName());
		    profile.setCustSurname(cust.getCustSurname());
		    profile.setEmail(cust.getEmail());
		    
		    Company company = companyRepository.findByCompanyId(cust.getCompanyId());
		    profile.setCompany(company);
		    int companyIdToUse = (company.getParentCompany() != null) ? company.getParentCompany() : company.getCompanyId();
		    ShippingAddress address = shippingAddressRepository.findShippingAddressByCompanyIdAndMainAddress(companyIdToUse, "1");
		    profile.setShippingAddress(address);
		    
		    return profile;
		}
	 
	 @Transactional
	 public ShippingAddress saveOrUpdateShippingAddress(Integer customerId ,ShippingAddress shippingAddress) {
		 ShippingAddress result = shippingAddressRepository.findShippingAddressByShipNo(shippingAddress.getShipNo());
		 if(result != null) {
			 ShippingAddress updateAddress = new ShippingAddress();
			 updateAddress.setShipNo(result.getShipNo());
			 updateAddress.setShipAddress(shippingAddress.getShipAddress());
			 updateAddress.setShipDistrict(shippingAddress.getShipDistrict());
			 updateAddress.setShipProvince(shippingAddress.getShipProvince());
			 updateAddress.setShipPostcode(shippingAddress.getShipPostcode());
			 updateAddress.setShipPhone(shippingAddress.getShipPhone());
			 updateAddress.setCompanyId(result.getCompanyId());
			 shippingAddress.setMainAddress("0");
			 return shippingAddressRepository.save(updateAddress);
		 }else {
			 shippingAddress.setMainAddress("0");
			 return shippingAddressRepository.save(shippingAddress);
		 }
	 }
	 
	 public List<ShippingAddress> findByCompanyIdAndFlag(Integer companyId, String mainAddress){
		 Company company = companyRepository.findByCompanyId(companyId);
		 int companyIdToUse = (company.getParentCompany() != null) ? company.getParentCompany() : company.getCompanyId();
		 return shippingAddressRepository.findAllShippingAddressByCompanyIdAndMainAddress(companyIdToUse, mainAddress);
	 } 

	//  public DiscountProgressDTO findDiscountProgress(Integer contractId){
	// 	return profileRepositoryJdbc.getDiscountProgress(contractId);
	//  }
	 
}
	 
	 
