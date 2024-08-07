package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.Location;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.repositories.CustomerRepository;
import com.business.cosmy.repositories.LocationRepository;
import com.business.cosmy.repositories.ProfileRepository;
@Service
public class ProfileSerivce {
	 
	 @Autowired
	 ProfileRepository profileRepository;
	 
	 @Autowired
	 LocationRepository locationRepository;
	 
	 @Autowired
	 CustomerRepository customerRepository;
	 
	 public Profile findProfileByUsernameAndCompanyCode(String username, String companyCode){
		 	Customers cust = customerRepository.findByUsernameAndCompanyCode(username,companyCode);
		 	Profile profile =  profileRepository.findProfileByCustId(cust.getId());
	        return profile;
	 }     
	 
	 public List<Location> findLocation(String username, String companyCode){
		 Customers cust = customerRepository.findByUsernameAndCompanyCode(username,companyCode);
		 List<Location> location =  locationRepository.findLocationByCustId(cust.getId());
		 return location;
	 }      
	 
	 @Transactional
	 public Location saveOrUpdateLocation(String username, String companyCode ,Location location) {
		 Customers cust = customerRepository.findByUsernameAndCompanyCode(username,companyCode);
		 Location result = locationRepository.findLocationByCustIdAndLocationName(cust.getId(), location.getLocationName());
		 if(result != null) {
			 Location updateLocation = new Location();
			 updateLocation.setId(result.getId());
			 updateLocation.setCustId(result.getCustId());
			 updateLocation.setLocationName(location.getLocationName());
			 updateLocation.setLocationDesc(location.getLocationDesc());
			 updateLocation.setPhone(location.getPhone());
			 return locationRepository.save(updateLocation);
		 }else {
			 location.setCustId(cust.getId());
			 return locationRepository.save(location);
		 }
	 }
	 
}
	 
	 
