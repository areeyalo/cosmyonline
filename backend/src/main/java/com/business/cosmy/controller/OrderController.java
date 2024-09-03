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

import com.business.cosmy.dto.StockDTO;
import com.business.cosmy.dto.payload.response.OrderResponse;
import com.business.cosmy.entity.OrderHead;
import com.business.cosmy.entity.OrderShippingAddress;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.services.OrderService;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/order")
public class OrderController {
	
	@Autowired
    private OrderService orderService;
	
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
	public ResponseEntity<Carts> getOrderInCarts(@RequestParam Integer customerId, 
			@PathVariable("orderNo") String orderNo) {
		Carts response = orderService.findOrderInCarts(customerId,orderNo);
        if (response != null) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    //เพิ่มมาสำหรับปุ่ม cancel
    @PutMapping("/update/{orderNo}")
    public ResponseEntity<String> flagDelete(@PathVariable String orderNo) {
        try {
            orderService.flagDelete(orderNo);
            return new ResponseEntity<>("updated successfully", HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>("Error: " + e.getMessage(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    // @PutMapping("/{orderNo}")
    // public ResponseEntity<OrderHead> flagDelete() {
	// 	List<OrderHead> response = orderService.findByOrderHead();
    //     if (response != null) {
    //         return new ResponseEntity<>(response, HttpStatus.OK);
    //     } else {
    //         return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
    //     }
    // }
    
	@GetMapping("/shippingAddress/{orderNo}")
	public ResponseEntity<OrderShippingAddress> getOrderShippingAddressByOrderNo(@PathVariable("orderNo") String orderNo) {
		OrderShippingAddress response = orderService.findByOrderNo(orderNo);
        if (response != null) {
            return new ResponseEntity<>(response, HttpStatus.OK);
        } else {
            return new ResponseEntity<>(response, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }
}
