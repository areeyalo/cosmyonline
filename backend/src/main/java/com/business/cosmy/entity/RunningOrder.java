package com.business.cosmy.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Data;

@Entity
@Data
@Table(name = "CM_RUNNING_ORDER")
public class RunningOrder {
	
	@Id
	@Column(name="YEAR")
	private String year;
    
    @Column(name="MONTH")
	private String month;
    
    @Column(name="PRECODE_RUNNING")
	private String precodeRunning;
    
    @Column(name="RUNNING_ORDER")
	private Integer runningOrder;
    
    @Column(name="FLAG_DEL")
	private String flagDel;
}
