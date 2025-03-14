package com.business.cosmy.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "CM_MAS_COLOR_HEX")
public class ColorHex {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "COLOR_ID")
	private Integer colorId;

	@Column(name = "COLOR_GROUP")
	private String colorGroup;

	@Column(name = "COLOR_NAME_TH")
	private String colorNameTH;
	
	@Column(name = "COLOR_NAME_EN")
	private String colorNameEN;
	
	@Column(name = "COLOR_CODE")
	private String colorCode;
	
	@Column(name = "COLOR_CODE_HEX")
	private String colorCodeHex;
	
	@Column(name = "IS_ISO")
	private Integer isISO;
	
	@Column(name = "FLAG_DEL")
	private String flagDel;
}
