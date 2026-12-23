
package com.elderlyassist.backend.controller;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class HealthController {

    private final JdbcTemplate jdbcTemplate;

    public HealthController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @GetMapping("/health")
    public Map<String, Object> healthCheck() {

        String database = jdbcTemplate.queryForObject(
            "SELECT DATABASE()", String.class
        );

        return Map.of(
            "application", "Elderly Assistance Platform",
            "status", "RUNNING",
            "database", database,
            "databaseStatus", "CONNECTED"
        );
    }
}
