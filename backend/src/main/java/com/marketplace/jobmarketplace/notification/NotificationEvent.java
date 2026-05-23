package com.marketplace.jobmarketplace.notification;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

public record NotificationEvent(
        String type,
        UUID aggregateId,
        UUID recipientId,
        String message,
        Map<String, String> metadata,
        Instant occurredAt
) {
    public static NotificationEvent jobPosted(UUID jobId, String title) {
        return new NotificationEvent(
                "JOB_POSTED",
                jobId,
                null,
                "Job posted: " + title,
                Map.of("jobTitle", title),
                Instant.now()
        );
    }

    public static NotificationEvent applicationSubmitted(
            UUID applicationId,
            UUID recruiterId,
            String candidateName,
            String jobTitle
    ) {
        return new NotificationEvent(
                "APPLICATION_SUBMITTED",
                applicationId,
                recruiterId,
                candidateName + " applied to " + jobTitle,
                Map.of("candidateName", candidateName, "jobTitle", jobTitle),
                Instant.now()
        );
    }
}

