package com.business.cosmy.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.business.cosmy.entity.ItemCategory;
import com.business.cosmy.repositories.ItemCategoryRepository;

@Service
public class ItemCategoryService {

    @Autowired
    private ItemCategoryRepository itemCategoryRepository;

    public List<ItemCategory> findByFlagDel(String flagDel) {
        return itemCategoryRepository.findByFlagDel(flagDel);
    }

    public Long countTotal(String flagDel){
        return itemCategoryRepository.count();
    }
}
