package com.marketplace.jobmarketplace.job.dto;

import com.marketplace.jobmarketplace.job.WorkplaceType;
import java.util.Set;
import java.util.UUID;

public record JobSearchResponse(
        UUID id,
        String companyName,
        String title,
        String description,
        String location,
        WorkplaceType workplaceType,
        Integer minSalary,
        Integer maxSalary,
        Set<String> skills,
        double score
) {
}

