package com.business.cosmy.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ItemCategory;

public interface ItemCategoryRepository extends JpaRepository<ItemCategory, Integer> {

    List<ItemCategory> findByFlagDel(String flagDel);
    Long countByflagDel(String flagDel);
}