package com.aemiss;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point of the AEMISS digital portal backend.
 * Layered architecture: controller -> service -> repository -> entity
 */
@SpringBootApplication
public class AemissPlatformApplication {
    public static void main(String[] args) {
        SpringApplication.run(AemissPlatformApplication.class, args);
    }
}
