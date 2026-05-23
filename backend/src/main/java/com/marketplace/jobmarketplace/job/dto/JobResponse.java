package com.marketplace.jobmarketplace.job.dto;

import com.marketplace.jobmarketplace.job.Job;
import com.marketplace.jobmarketplace.job.JobStatus;
import com.marketplace.jobmarketplace.job.WorkplaceType;
import java.time.Instant;
import java.util.Set;
import java.util.UUID;

public record JobResponse(
        UUID id,
        UUID recruiterId,
        String companyName,
        String title,
        String description,
        String location,
        WorkplaceType workplaceType,
        Integer minSalary,
        Integer maxSalary,
        JobStatus status,
        Set<String> skills,
        Instant createdAt
) {
    public static JobResponse from(Job job) {
        return new JobResponse(
                job.getId(),
                job.getRecruiter().getId(),
                job.getRecruiter().getCompanyName(),
                job.getTitle(),
                job.getDescription(),
                job.getLocation(),
                job.getWorkplaceType(),
                job.getMinSalary(),
                job.getMaxSalary(),
                job.getStatus(),
                job.getSkills(),
                job.getCreatedAt()
        );
    }
}

