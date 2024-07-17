package com.business.cosmy.repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.Location;

public interface LocationRepository extends JpaRepository<Location, Integer>{

	List<Location> findLocationByCustId(Integer custId);
	
	Location findLocationByCustIdAndLocationName(Integer custId, String locationName);

}
