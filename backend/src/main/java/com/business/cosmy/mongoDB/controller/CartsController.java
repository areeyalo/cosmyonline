package com.business.cosmy.mongoDB.controller;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.OrderHistoryDTO;
import com.business.cosmy.dto.OrderHistoryResponse;
import com.business.cosmy.exception.CustomException;
import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductRequest;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.service.CartsService;
import com.business.cosmy.services.OrderHistoryService;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/carts")
public class CartsController {

    @Autowired
    private CartsService cartsService;

    @Autowired
    private OrderHistoryService orderHistoryService;

    @PostMapping("/create")
    public ResponseEntity<Carts> createCarts(@RequestParam Integer customerId,
    		@RequestBody List<ProductRequest> requests) {
        Carts carts = cartsService.createCustomer(customerId, requests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @GetMapping("/get")
    public ResponseEntity<Carts> getCarts(@RequestParam Integer customerId) {
        Carts customers = cartsService.getCartByCustomerId(customerId);
        return ResponseEntity.ok(customers);
    }

    @PostMapping("/additem")
    public ResponseEntity<Carts> addItem(@RequestParam Integer customerId,
    		@RequestParam BigInteger productId,
    		@RequestParam String color,
            @RequestBody List<ItemRequest> itemRequests) {
        Carts updatedCart = cartsService.addItem(customerId, productId, color, itemRequests);
        if (updatedCart != null) {
            return ResponseEntity.ok(updatedCart);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    @PutMapping("/updateqty")
    public ResponseEntity<Carts> updateReqQty(
    		@RequestParam Integer customerId,
    		@RequestParam BigInteger productId,
    		@RequestParam String color,
            @RequestBody List<ItemRequest> itemRequests) {

        Carts carts = cartsService.updateReqQty(customerId, productId, color, itemRequests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @DeleteMapping("/removeItem")
    public void removeItem(@RequestParam Integer customerId,
    		@RequestParam BigInteger productId,
    		@RequestParam String color,
            @RequestParam String cup,
            @RequestParam String size) {
        cartsService.removeItem(customerId, productId, color, cup, size);
    }
    
    @PutMapping("/updateCarts")
    public ResponseEntity<Carts> updateCart(
    		@RequestParam Integer customerId,
    		@RequestParam String orderNo) {

        Carts carts = cartsService.updateCart(customerId, orderNo);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    // @GetMapping("/orderHistory/{customerId}")
    // public ResponseEntity<List<OrderHistoryDTO>> findByCustomerId(@PathVariable("customerId") Integer customerId, Integer companyId) {
    //     List<OrderHistoryDTO> customers = orderHistoryService.findByCustomerId(customerId, companyId); //ใช้ service ให้ถูก
    //     return ResponseEntity.ok(customers);
    // }

    @GetMapping("/orderHistory/{customerId}/{companyId}")
    public ResponseEntity<OrderHistoryResponse> findByCustomerId(
            @RequestParam(defaultValue = "0") Integer pageNo,
            @RequestParam(defaultValue = "5") Integer pageSize,
            @RequestParam(defaultValue = "companyName") String sortBy,
            @RequestParam(required = false, defaultValue = "") String search,
            @RequestParam(required = false, defaultValue ="startDate") String startDate, 
            @RequestParam(required = false, defaultValue ="endDate") String endDate, 
            @PathVariable("customerId") Integer customerId, 
            @PathVariable("companyId") Integer companyId) throws CustomException{

                System.out.println("Customer ID: " + customerId);
                System.out.println("Company ID: " + companyId);
                System.out.println("Page No: " + pageNo + ", Page Size: " + pageSize + ", Search: " + search);

   try {
	        Page<OrderHistoryDTO> response = orderHistoryService.findByCustomerId(pageNo, pageSize, sortBy, search, customerId, companyId, startDate, endDate);
	        List<OrderHistoryDTO> listOrderHistory = response.getContent();
                System.out.println("Fetched Order History: " + listOrderHistory);

	        OrderHistoryResponse result = new OrderHistoryResponse();
	        result.setTotal(response.getTotalElements());
	        result.setOrderHistoryList(listOrderHistory);
	        return new ResponseEntity<>(result, HttpStatus.OK);
	    } catch (Exception e) {
	        throw new CustomException("Cannot Get Customer Data: " + e.getMessage());
	    }
    }
    @GetMapping("/orderHistoryCount/{customerId}")
    public ResponseEntity<Integer> getOrderCount(@PathVariable("customerId") Integer customerId, Integer companyId) {
        Integer customers = orderHistoryService.getOrderCount(customerId, companyId);
        return ResponseEntity.ok(customers);
    }

    // @GetMapping("/orderHistoryPageAndSearch")
    // public ResponseEntity<Page<OrderHistoryDTO>> findAll(
    //         @RequestParam(defaultValue = "0") Integer pageNo,
    //         @RequestParam(defaultValue = "5") Integer pageSize,
    //         @RequestParam(defaultValue = "customerId") String sortBy,
    //         @RequestParam(required = false, defaultValue = "") String search ) {
    //     Page<OrderHistoryDTO> customers = orderHistoryService.findAll(pageNo, pageSize, sortBy, search);
    //     return ResponseEntity.ok(customers);
    // }



    
    @PostMapping("/reorder")
    public ResponseEntity<Carts> reOrder(@RequestParam Integer customerId,@RequestBody Carts carts) {
        Carts cart = cartsService.reOrder(customerId, carts);
        return ResponseEntity.status(HttpStatus.CREATED).body(cart);
    }
}
