package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.business.cosmy.entity.Location;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.repositories.LocationRepository;
import com.business.cosmy.repositories.ProfileRepository;
@Service
public class ProfileSerivce {
	 
	 @Autowired
	 ProfileRepository profileRepository;
	 
	 @Autowired
	 LocationRepository locationRepository;
	 
	 
	 public Profile findProfileByCustomerId(Integer customerId){
		 return  profileRepository.findProfileByCustId(customerId);
	 }     
	 
	 public List<Location> findLocationByCustomerId(Integer customerId){
		 return locationRepository.findLocationByCustId(customerId);
	 }      
	 
	 @Transactional
	 public Location saveOrUpdateLocation(Integer customerId ,Location location) {
		 Location result = locationRepository.findLocationByCustIdAndLocationName(customerId, location.getLocationName());
		 if(result != null) {
			 Location updateLocation = new Location();
			 updateLocation.setId(result.getId());
			 updateLocation.setCustId(result.getCustId());
			 updateLocation.setLocationName(location.getLocationName());
			 updateLocation.setLocationDesc(location.getLocationDesc());
			 updateLocation.setPhone(location.getPhone());
			 return locationRepository.save(updateLocation);
		 }else {
			 location.setCustId(customerId);
			 return locationRepository.save(location);
		 }
	 }

	//  //สำหรับgetข้อมูลCM_PROFILE
	//  public Profile findCMProfileByCustomerId(Integer customerId){
	// 	return  profileRepository.findCMProfileByCustId(customerId);
	// }   
	 
}
	 
	 
