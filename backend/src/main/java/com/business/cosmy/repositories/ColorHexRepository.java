package com.business.cosmy.repositories;

import org.springframework.data.jpa.repository.JpaRepository;

import com.business.cosmy.entity.ColorHex;

public interface ColorHexRepository extends JpaRepository<ColorHex, Integer>{

	ColorHex findColorHexByColorCode(String colorCode);
}
