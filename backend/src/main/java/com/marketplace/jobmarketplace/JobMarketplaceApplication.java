package com.marketplace.jobmarketplace;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@EnableCaching
@SpringBootApplication
public class JobMarketplaceApplication {
    public static void main(String[] args) {
        SpringApplication.run(JobMarketplaceApplication.class, args);
    }
}

