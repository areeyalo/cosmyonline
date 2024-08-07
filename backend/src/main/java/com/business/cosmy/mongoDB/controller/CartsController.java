package com.business.cosmy.mongoDB.controller;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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
    public ResponseEntity<Carts> createCarts(@RequestParam String username,
    		@RequestParam String companyCode,
    		@RequestBody List<ProductRequest> requests) {
        Carts carts = cartsService.createCustomer(username, companyCode, requests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @GetMapping("/get")
    public ResponseEntity<Carts> getCarts(@RequestParam String username,
    		@RequestParam String companyCode) {
        Carts customers = cartsService.getCarts(username,companyCode);
        return ResponseEntity.ok(customers);
    }

    @PostMapping("/additem")
    public ResponseEntity<Carts> addItem(@RequestParam String username,
    		@RequestParam String companyCode,
    		@RequestParam BigInteger productId,
    		@RequestParam String color,
            @RequestBody List<ItemRequest> itemRequests) {
        Carts updatedCart = cartsService.addItem(username,companyCode, productId, color, itemRequests);
        if (updatedCart != null) {
            return ResponseEntity.ok(updatedCart);
        } else {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
    
    @PutMapping("/updateqty")
    public ResponseEntity<Carts> updateReqQty(
    		@RequestParam String username,
    		@RequestParam String companyCode,
    		@RequestParam BigInteger productId,
    		@RequestParam String color,
            @RequestBody List<ItemRequest> itemRequests) {

        Carts carts = cartsService.updateReqQty(username,companyCode, productId, color, itemRequests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @DeleteMapping("/removeItem")
    public void removeItem(@RequestParam String username,
    		@RequestParam String companyCode,
    		@RequestParam BigInteger productId,
    		@RequestParam String color,
            @RequestParam String cup,
            @RequestParam String size) {
        cartsService.removeItem(username,companyCode, productId, color, cup, size);
    }
    
    @PutMapping("/updateCarts")
    public ResponseEntity<Carts> updateCart(
    		@RequestParam String username,
    		@RequestParam String companyCode,
            @PathVariable("orderNo") String orderNo) {

        Carts carts = cartsService.updateCart(username,companyCode, orderNo);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @GetMapping("/orderHistory/{customerId}")
    public ResponseEntity<List<OrderHistoryDTO>> findByCustomerId(@PathVariable("customerId") Integer customerId) {
        List<OrderHistoryDTO> customers = orderHistoryService.findByCustomerId(customerId); //ใช้ service ให้ถูก
        return ResponseEntity.ok(customers);
    }
}
