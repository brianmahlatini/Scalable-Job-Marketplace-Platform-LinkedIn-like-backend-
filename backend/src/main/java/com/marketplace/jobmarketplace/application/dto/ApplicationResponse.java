package com.marketplace.jobmarketplace.application.dto;

import com.marketplace.jobmarketplace.application.ApplicationStatus;
import com.marketplace.jobmarketplace.application.JobApplication;
import java.time.Instant;
import java.util.UUID;

public record ApplicationResponse(
        UUID id,
        UUID jobId,
        String jobTitle,
        UUID candidateId,
        String candidateName,
        ApplicationStatus status,
        Instant createdAt
) {
    public static ApplicationResponse from(JobApplication application) {
        return new ApplicationResponse(
                application.getId(),
                application.getJob().getId(),
                application.getJob().getTitle(),
                application.getCandidate().getId(),
                application.getCandidate().getFullName(),
                application.getStatus(),
                application.getCreatedAt()
        );
    }
}

