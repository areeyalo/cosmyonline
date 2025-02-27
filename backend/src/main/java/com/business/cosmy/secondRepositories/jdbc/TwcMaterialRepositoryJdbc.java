package com.business.cosmy.secondRepositories.jdbc;

import com.business.cosmy.secondEntity.TwcMaterialAllDTO;

public interface TwcMaterialRepositoryJdbc {
	
	TwcMaterialAllDTO findMaterialByItemCodeAndCupAndSizeAndColor(String itemCode, String cup, String size, String color);
	
	TwcMaterialAllDTO findMaterialByItemCode(String itemCode);
}
