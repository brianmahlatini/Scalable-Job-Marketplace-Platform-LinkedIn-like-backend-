package com.marketplace.jobmarketplace.recruiter;

import com.marketplace.jobmarketplace.job.JobStatus;
import java.util.Set;
import java.util.UUID;

public record RecruiterJobSummary(
        UUID id,
        String title,
        String location,
        JobStatus status,
        Set<String> skills
) {
}

