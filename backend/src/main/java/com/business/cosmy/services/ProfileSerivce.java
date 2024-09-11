package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.entity.Profile;
import com.business.cosmy.entity.ShippingAddress;
import com.business.cosmy.repositories.ProfileRepository;
import com.business.cosmy.repositories.ShippingAddressRepository;
@Service
public class ProfileSerivce {
	 
	 @Autowired
	 private ProfileRepository profileRepository;
	 
	 @Autowired
	 private ShippingAddressRepository shippingAddressRepository;
	 
	 
	 public Profile findProfileByCustomerId(Integer customerId){
		 return  profileRepository.findProfileByCustId(customerId);
	 }     

	//  //สำหรับgetข้อมูลCM_PROFILE
	//  public Profile findCMProfileByCustomerId(Integer customerId){
	// 	return  profileRepository.findCMProfileByCustId(customerId);
	// }   
	 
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
			 updateAddress.setCompanyCode(result.getCompanyCode());
			 shippingAddress.setDefaultAddressFlag("0");
			 return shippingAddressRepository.save(updateAddress);
		 }else {
			 shippingAddress.setDefaultAddressFlag("0");
			 return shippingAddressRepository.save(shippingAddress);
		 }
	 }
	 
	 public List<ShippingAddress> findByCompanyCodeAndFlag(String companyCode, String flag){
		 return shippingAddressRepository.findShippingAddressByCompanyCodeAndDefaultAddressFlag(companyCode,flag);
	 } 
	 
}
	 
	 
