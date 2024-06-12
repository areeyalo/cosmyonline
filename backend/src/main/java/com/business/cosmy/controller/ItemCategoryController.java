package com.business.cosmy.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.business.cosmy.entity.ItemCategory;
import com.business.cosmy.services.ItemCategoryService;

import org.springframework.web.bind.annotation.GetMapping;

@RestController
@CrossOrigin(origins = "*", allowedHeaders = "*")
@RequestMapping("/api/category")
public class ItemCategoryController {

    @Autowired
    ItemCategoryService itemCategoryService;

    @GetMapping("/list")
    public ResponseEntity<?> getItemCategory() {
        List<ItemCategory> category = itemCategoryService.findByFlagDel("0");
        return ResponseEntity.ok(category);
    }

}
