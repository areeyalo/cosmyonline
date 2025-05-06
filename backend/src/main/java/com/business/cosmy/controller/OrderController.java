package com.business.cosmy.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.ResponseDTO;
import com.business.cosmy.dto.payload.response.OrderResponse;
import com.business.cosmy.entity.OrderHead;
import com.business.cosmy.entity.OrderShippingAddress;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.services.OrderService;
import com.business.cosmy.services.StepService;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/order")
public class OrderController {
	
	@Autowired
    private OrderService orderService;

     @Autowired
    private StepService stepService;
	
	@PostMapping("/create")
    public ResponseEntity<OrderResponse> createOrder(@RequestParam Integer shipNo, @RequestBody Carts requests) {
        OrderResponse response = orderService.createOrder(shipNo,requests);
        if ("Success".equals(response.getStatus())) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
	
	@GetMapping("/All")
    public ResponseEntity<List<OrderHead>> findByOrder() {
		List<OrderHead> response = orderService.findByOrderHead();
        if (response != null) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
	
	@GetMapping("/{orderNo}")
	public ResponseEntity<Carts> getOrderInCarts(@PathVariable("orderNo") String orderNo) {
		Carts response = orderService.findOrderInCarts(orderNo);
        if (response != null) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    //เพิ่มมาสำหรับปุ่ม cancel
    @PutMapping("/update/{orderNo}/{customerId}")
    public ResponseEntity<String> flagDelete(@PathVariable String orderNo,@PathVariable Integer customerId) {
        try {
            orderService.flagDelete(orderNo, customerId);
            return new ResponseEntity<>("updated successfully", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
    
	@GetMapping("/shippingAddress/{orderNo}")
	public ResponseEntity<OrderShippingAddress> getOrderShippingAddressByOrderNo(@PathVariable("orderNo") String orderNo) {
		OrderShippingAddress response = orderService.findByOrderNo(orderNo);
        if (response != null) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
	
    @GetMapping("/reorder/{orderNo}")
    public ResponseEntity<Carts> getOrderReOrder(@PathVariable("orderNo") String orderNo) {
        Carts response = orderService.ReOrder(orderNo);
        if (response != null) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    @PostMapping("/update-step/{orderNo}/{customerId}")
    public ResponseEntity<ResponseDTO> updateStep(@PathVariable String orderNo,@PathVariable Integer customerId) {
        ResponseDTO response = stepService.updateStep(orderNo, customerId);
        return ResponseEntity.ok(response);
    }
}
