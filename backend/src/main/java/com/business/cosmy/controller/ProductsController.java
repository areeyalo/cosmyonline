package com.business.cosmy.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.entity.Products;
import com.business.cosmy.model.ProductResult;
import com.business.cosmy.services.ProductService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/products")
public class ProductsController {

    @Autowired
    ProductService productService;

    // @GetMapping("/list")
    // public ResponseEntity<?> getProductList() {
    // List<Products> products = productsService.findAll();
    // return ResponseEntity.ok(products);
    // }

    @GetMapping("/list")
    public ResponseEntity<ProductResult> getAllProducts(
            @RequestParam(required = true) Integer pageNo,
            @RequestParam(defaultValue = "20") Integer pageSize,
            @RequestParam(required = false) Integer productGroupId,
            @RequestParam(defaultValue = "productName", required = false) String sortBy) {
        List<Products> products = productService.getAllProducts("0", productGroupId, pageNo, pageSize, sortBy);

        Integer totalRow = 0;
        if (productGroupId != null) {
            totalRow = productService.countTotalbyProductGroupId("0", productGroupId);
        } else {
            totalRow = productService.countTotal("0");
        }

        ProductResult result = new ProductResult();
        result.totalRow = totalRow;
        result.productList = products;
        result.totalPage = (int) Math.ceil((float) totalRow / pageSize);
        return ResponseEntity.ok(result);
    }

}
