package com.business.cosmy.secondRepositories.jdbc;

import java.util.Optional;

import com.business.cosmy.secondEntity.TwcMaterialAllDTO;

public interface TwcMaterialRepositoryJdbc {
	
	Optional<TwcMaterialAllDTO> findMaterialByItemCodeAndCupAndSizeAndColor(String itemCode, String cup, String size, String color);
	
	TwcMaterialAllDTO findMaterialByItemCode(String itemCode);
	
	TwcMaterialAllDTO findColorByItemCodeAndColorCode(String itemCode, String colorCode);
}
