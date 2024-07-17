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
	 
	 public Profile findProfileByCustId(Integer custId){
	        return profileRepository.findProfileByCustId(custId);
	    }     
	 
	 public List<Location> findLocationByCustId(Integer custId){
	        return locationRepository.findLocationByCustId(custId);
	    }  
	 
	 @Transactional
	 public Location saveOrUpdateLocation(Location location) {
		 Location result = locationRepository.findLocationByCustIdAndLocationName(location.getCustId(), location.getLocationName());
		 if(result != null) {
			 Location updateLocation = new Location();
			 updateLocation.setId(result.getId());
			 updateLocation.setCustId(result.getCustId());
			 updateLocation.setLocationName(location.getLocationName());
			 updateLocation.setLocationDesc(location.getLocationDesc());
			 updateLocation.setPhone(location.getPhone());
			 return locationRepository.save(updateLocation);
		 }else {
			 return locationRepository.save(location);
		 }
	 }
	 
}
	 
	 
