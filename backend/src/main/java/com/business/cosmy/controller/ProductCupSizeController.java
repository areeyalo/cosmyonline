package com.business.cosmy.controller;

import java.math.BigInteger;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.dto.ProductCupsizeDTO;
import com.business.cosmy.entity.ProductCupSize;
import com.business.cosmy.exception.ResourceNotFoundException;
import com.business.cosmy.model.ProductCupSizeResult;
import com.business.cosmy.services.ProductCupSizeService;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/products/cupsize")
public class ProductCupSizeController {

    @Autowired
    ProductCupSizeService productCupSizeService;

//    @GetMapping("/{productId}")
//    public ResponseEntity<ProductCupSizeResult> getProductDetail(@PathVariable("productId") BigInteger productId)
//            throws ResourceNotFoundException {
//        List<ProductCupSize> cupsize = productCupSizeService.findAllByProductIdAndFlagDel(productId, "0");
//        ProductCupSizeResult result = new ProductCupSizeResult();
//        result.productId = productId;
//        result.cupSize = cupsize;
//        if (cupsize != null)
//            return ResponseEntity.ok(result);
//        else
//            throw new ResourceNotFoundException("Cup Size Not Found", HttpStatus.NO_CONTENT);
//
//    }
    
    @GetMapping("/{productId}/{colorCode}")
    public ResponseEntity<ProductCupSizeResult> getTotalProductStock(@PathVariable("productId") BigInteger productId,
    		@PathVariable("colorCode") String colorCode)
            throws ResourceNotFoundException {
        List<ProductCupsizeDTO> cupsize = productCupSizeService.findTotalStockByProductId(productId,colorCode);
        ProductCupSizeResult result = new ProductCupSizeResult();
        result.productId = productId;
        result.cupSize = cupsize;
        if (cupsize != null)
            return ResponseEntity.ok(result);
        else
            throw new ResourceNotFoundException("Cup Size Not Found", HttpStatus.NO_CONTENT);

    }
}
