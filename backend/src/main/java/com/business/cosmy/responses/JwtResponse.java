package com.business.cosmy.responses;

import lombok.Data;

@Data
public class JwtResponse {
 private String accessToken;
 private String username;
 private String email;
 private Integer companyId;
 private Integer id;
 private String role;


 public JwtResponse(String accessToken, String username, String email, Integer companyId,Integer id, String role){
    this.accessToken = accessToken;
    this.username = username;
    this.email = email;
    this.companyId = companyId;
    this.id = id;
    this.role = role;
 }

}
