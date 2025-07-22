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

import com.business.cosmy.dto.DiscountProgressDTO;
import com.business.cosmy.dto.ProfileDTO;
import com.business.cosmy.entity.ShippingAddress;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.repositories.jdbc.ProfileRepositoryJdbc;
import com.business.cosmy.services.ProfileSerivce;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/profile")
public class ProfileController {

	@Autowired 
	ProfileSerivce profileSerivce;

    @Autowired
    ProfileRepositoryJdbc profileRepositoryJdbc;

    @GetMapping("/get/{customerId}")
    public ResponseEntity<ProfileDTO> getProfileByCustomerId(@PathVariable Integer customerId)throws ResourceNotFoundException {
    	ProfileDTO profile = profileSerivce.findProfileByCustomerId(customerId);
        if (profile != null) {
            return ResponseEntity.ok(profile);
        }
        else {
            throw new ResourceNotFoundException("Profile Not Found", HttpStatus.NO_CONTENT);
        }

    }
    
    @GetMapping("/shippingAddress/companyId/{companyId}/mainAddress/{mainAddress}")
    public ResponseEntity<List<ShippingAddress>> getShippingAddressByCompanyId(@PathVariable Integer companyId
    		,@PathVariable String mainAddress)throws ResourceNotFoundException {
    	List<ShippingAddress> shippingAddress = profileSerivce.findByCompanyIdAndFlag(companyId, mainAddress);
        if (shippingAddress != null) {
            return ResponseEntity.ok(shippingAddress);
        }
        else {
            throw new ResourceNotFoundException("Shipping Address Not Found", HttpStatus.NO_CONTENT);
        }

    }
    
    @PostMapping("/shippingAddress/saveOrUpdate")
    public ResponseEntity<ShippingAddress> saveOrUpdateShippingAddress(@RequestParam Integer customerId, @RequestBody ShippingAddress shippingAddress) {
    	ShippingAddress response = profileSerivce.saveOrUpdateShippingAddress(customerId,shippingAddress);
        return ResponseEntity.ok(response);
    }
    
    @GetMapping("/discount/progress")
    public ResponseEntity<DiscountProgressDTO> getCurrentDiscountProgress(@RequestParam Integer companyId) {
      
        DiscountProgressDTO response = profileRepositoryJdbc.getDiscountProgress(companyId);
        return ResponseEntity.ok(response);
    }
    
}
