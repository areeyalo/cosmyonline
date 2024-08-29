package com.business.cosmy.repositories;


import org.springframework.data.jpa.repository.JpaRepository;
import com.business.cosmy.entity.Profile;

public interface ProfileRepository extends JpaRepository<Profile, Integer> {

	Profile findProfileByCustId(Integer custId);

	//Profile findCMProfileByCustId(Integer custId);
    
}
