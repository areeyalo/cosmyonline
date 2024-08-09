package com.business.cosmy.responses;

import lombok.Data;

@Data
public class JwtResponse {
 private String accessToken;
 private String username;
 private String email;
 private String companyCode;
 private Integer id;


 public JwtResponse(String accessToken, String username, String email, String companyCode,Integer id){
    this.accessToken = accessToken;
    this.username = username;
    this.email = email;
    this.companyCode = companyCode;
    this.id = id;
 }

}
