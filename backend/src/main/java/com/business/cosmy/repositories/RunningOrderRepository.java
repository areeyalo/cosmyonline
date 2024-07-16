package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.RunningOrder;

public interface RunningOrderRepository extends JpaRepository<RunningOrder,String>{

	RunningOrder findByYearAndMonth (String year, String month);
}
