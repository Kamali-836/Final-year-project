
package com.elderlyassist.backend.dto;

public record AuthResponse(
    String message,
    String token,
    String email,
    String fullName,
    String role
) {}
