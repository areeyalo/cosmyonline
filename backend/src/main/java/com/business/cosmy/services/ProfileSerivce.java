package com.business.cosmy.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.Profile;
import com.business.cosmy.repositories.ProfileRepository;

@Service
public class ProfileSerivce {

	 @Autowired
	 ProfileRepository profileRepository;
	 
	 public Profile findByCustId(Integer custId){
	        return profileRepository.findByCustId(custId);
	    }     
	 
}
	 
	 
