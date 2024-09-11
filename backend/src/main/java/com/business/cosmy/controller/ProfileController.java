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

import com.business.cosmy.entity.Profile;
import com.business.cosmy.entity.ShippingAddress;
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
    
    @GetMapping("/shippingAddress/companyCode/{companyCode}/flag/{flag}")
    public ResponseEntity<List<ShippingAddress>> getShippingAddressByCompanyCode(@PathVariable String companyCode
    		,@PathVariable String flag)throws ResourceNotFoundException {
    	List<ShippingAddress> shippingAddress = profileSerivce.findByCompanyCodeAndFlag(companyCode,flag);
        if (shippingAddress != null)
            return ResponseEntity.ok(shippingAddress);
        else
            throw new ResourceNotFoundException("Shipping Address Not Found", HttpStatus.NO_CONTENT);

    }
    
    @PostMapping("/shippingAddress/saveOrUpdate")
    public ResponseEntity<ShippingAddress> saveOrUpdateShippingAddress(@RequestParam Integer customerId, @RequestBody ShippingAddress shippingAddress) {
    	ShippingAddress response = profileSerivce.saveOrUpdateShippingAddress(customerId,shippingAddress);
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
