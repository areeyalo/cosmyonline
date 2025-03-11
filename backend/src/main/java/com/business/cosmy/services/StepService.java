package com.business.cosmy.services;

import java.util.Date;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.dto.ResponseDTO;
import com.business.cosmy.entity.Customers;
import com.business.cosmy.entity.LogStepData;
import com.business.cosmy.entity.OrderHead;
import com.business.cosmy.repositories.CustomersRepository;
import com.business.cosmy.repositories.LogStepDataRepository;
import com.business.cosmy.repositories.OrderHeadRepository;

@Service
public class StepService {

	@Autowired
	LogStepDataRepository logStepDataRepository;
	
	@Autowired
	OrderHeadRepository orderHeadRepository;
	
	@Autowired
	CustomersRepository customersRepository;
	
	public ResponseDTO updateStep(String orderNo, Integer customerId) { 
		
		ResponseDTO response = new ResponseDTO();
		
		try {
			OrderHead order = orderHeadRepository.findByOrderNo(orderNo);
			if (order == null) {
				response.setTotalSuccess(0);
				response.setMessage("Order not found: " + orderNo);
				return response;
			}

			Optional<Customers> customerOptional = customersRepository.findById(customerId);
			if (!customerOptional.isPresent()) {
				response.setTotalSuccess(0);
				response.setMessage("Customer not found: " + customerId);
				return response;
			}
			Customers user = customerOptional.get();

			LogStepData log = new LogStepData();
			log.setLogId(UUID.randomUUID()); 
			log.setUserId(user.getUsername());
			log.setName(user.getCustName());
			log.setSurName(user.getCustSurname());
			log.setOrderId(order.getOrderId());
			log.setStepId(order.getStepId());
			log.setTimeStamp(new Date());

			logStepDataRepository.save(log);

			response.setTotalSuccess(1);
			response.setMessage(
					"Update Step success for order: " + order.getOrderNo() + ", Step: " + order.getStepId());
		} catch (Exception e) {
			response.setTotalFail(1);
			response.setMessage("Error updating step: " + e.getMessage());
		}
		return response;

	}
}
