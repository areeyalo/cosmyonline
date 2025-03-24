package com.business.cosmy.controller;

import java.math.BigInteger;
import java.util.List;

import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.ProductColorDTO;
import com.business.cosmy.entity.ProductImages;
import com.business.cosmy.entity.Products;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.model.ProductResult;
import com.business.cosmy.repositories.ProductRepository;
import com.business.cosmy.services.ProductService;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/products/")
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
            @RequestParam(required = false) Integer productTypeId,
            @RequestParam(defaultValue = "") String keyword,
            @RequestParam(defaultValue = "productName", required = false) String sortBy) {
        List<Products> products = productService.getAllProducts("0", productTypeId, keyword, pageNo, pageSize, sortBy);

        Integer totalRow = 0;
        if (productTypeId != null && !StringUtils.isNotBlank(keyword)) {
            totalRow = productService.countTotalbyProductTypeId("0", productTypeId);
        } else if (productTypeId != null && StringUtils.isNotBlank(keyword)) {
            totalRow = productService.countTotalbyProductTypeIdAndProductName("0", productTypeId, keyword);
        } else {
            totalRow = productService.countTotal("0");
        }

        ProductResult result = new ProductResult();
        result.totalRow = totalRow;
        result.productList = products;
        result.totalPage = (int) Math.ceil((float) totalRow / pageSize);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{productId}")
    public ResponseEntity<Products> getProductDetail(@PathVariable("productId") BigInteger productId)
            throws ResourceNotFoundException {
        Products product = productService.findProductByProductId(productId);
        if (product != null)
            return ResponseEntity.ok(product);
        else
            throw new ResourceNotFoundException("Product Not Found", HttpStatus.NO_CONTENT);

    }

    // @GetMapping("/{productId}/colors")
    // public ResponseEntity<List<ProductColors>>
    // getProductColors(@PathVariable("productId") BigInteger productId)
    // throws ResourceNotFoundException {
    // List<ProductColors> colors = productService.getProductColors(productId);
    // if( colors != null)
    // return ResponseEntity.ok(colors);
    // else
    // throw new ResourceNotFoundException("Product Not Found",
    // HttpStatus.NO_CONTENT);
    // }

    @GetMapping("/{productId}/colors")
    public ResponseEntity<List<ProductColorDTO>> getColorInProductImgByProductIdAndProductHead(
            @PathVariable("productId") BigInteger productId)
            throws ResourceNotFoundException {
        List<ProductColorDTO> colors = productService.getProductColors(productId);
        if (colors != null)
            return ResponseEntity.ok(colors);
        else
            throw new ResourceNotFoundException("Product Not Found", HttpStatus.NO_CONTENT);
    }

}
