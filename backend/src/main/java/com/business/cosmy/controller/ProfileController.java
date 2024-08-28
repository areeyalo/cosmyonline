package com.business.cosmy.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.entity.Location;
import com.business.cosmy.entity.Profile;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.services.ProfileSerivce;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/profile")
public class ProfileController {

	@Autowired 
	ProfileSerivce profileSerivce;
	
    @GetMapping("/get/{customerId}")
    public ResponseEntity<Profile> getProfileByCustomerId(@PathVariable Integer customerId)throws ResourceNotFoundException {
    	Profile product = profileSerivce.findProfileByCustomerId(customerId);
        if (product != null)
            return ResponseEntity.ok(product);
        else
            throw new ResourceNotFoundException("Profile Not Found", HttpStatus.NO_CONTENT);

    }
    
    @GetMapping("/location/customer/{customerId}")
    public ResponseEntity<List<Location>> getLocationByCustomerId(@PathVariable Integer customerId)throws ResourceNotFoundException {
    	List<Location> location = profileSerivce.findLocationByCustomerId(customerId);
        if (location != null)
            return ResponseEntity.ok(location);
        else
            throw new ResourceNotFoundException("Location Not Found", HttpStatus.NO_CONTENT);

    }
    
    @PostMapping("/location/saveOrUpdate")
    public ResponseEntity<Location> saveOrUpdateLocation(@RequestParam Integer customerId, @RequestBody Location location) {
    	Location response = profileSerivce.saveOrUpdateLocation(customerId,location);
        return ResponseEntity.ok(response);
    }

    // //สำหรับgetข้อมูลใน CM_PROFILE
    // @GetMapping("/get/profile/{customerId}")
    // public ResponseEntity<Profile> getCMProfileByCustomerId(@PathVariable Integer customerId)throws ResourceNotFoundException {
    // 	Profile product = profileSerivce.findCMProfileByCustomerId(customerId);
    //     if (product != null)
    //         return ResponseEntity.ok(product);
    //     else
    //         throw new ResourceNotFoundException("Profile Not Found", HttpStatus.NO_CONTENT);

    // }
    
}
