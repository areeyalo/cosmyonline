package com.business.cosmy.mongoDB.controller;

import java.math.BigInteger;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.mongoDB.dto.payload.request.ItemRequest;
import com.business.cosmy.mongoDB.dto.payload.request.ProductDetailRequest;
import com.business.cosmy.mongoDB.entity.CartItem;
import com.business.cosmy.mongoDB.entity.Carts;
import com.business.cosmy.mongoDB.entity.ProductDetail;
import com.business.cosmy.mongoDB.service.CartsService;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/carts")
public class CartsController {

    @Autowired
    private CartsService cartsService;

    @PostMapping("/create/carts/{customerId}")
    public ResponseEntity<Carts> createCarts(@PathVariable("customerId") Integer customerId, @RequestBody List<ProductDetailRequest> requests) {
        Carts carts = cartsService.createCustomer(customerId, requests);
        return ResponseEntity.status(HttpStatus.CREATED).body(carts);
    }

    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Carts>> getCartsByCustomerId(@PathVariable("customerId") Integer customerId) {
        List<Carts> customers = cartsService.getCartsByCustomerId(customerId);
        return ResponseEntity.ok(customers);
    }

    // @PostMapping("/{customerId}/products")
    // public void addProductDetail(@PathVariable Integer customerId, @RequestBody ProductDetail newProductDetail) {
    //     cartsService.addProductDetail(customerId, newProductDetail);
    // }

    @PostMapping("/{customerId}/products/{productId}/color/{color}/items")
    public void addItem(@PathVariable Integer customerId,
                        @PathVariable BigInteger productId,
                        @PathVariable String color,
                        @RequestBody List<ItemRequest> itemRequests) {
        cartsService.addItem(customerId, productId, color, itemRequests);
    }

}
