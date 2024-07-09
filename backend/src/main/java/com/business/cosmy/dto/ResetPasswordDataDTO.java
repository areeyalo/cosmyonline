package com.business.cosmy.dto;

import lombok.Data;

@Data
public class ResetPasswordDataDTO {
    private String email;
    private String code;
    private String hashCode;
}
