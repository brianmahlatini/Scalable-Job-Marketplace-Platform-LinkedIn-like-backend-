package com.marketplace.jobmarketplace.recruiter;

import java.util.List;
import java.util.UUID;

public record DashboardResponse(
        UUID recruiterId,
        String companyName,
        int openJobs,
        long totalApplications,
        List<RecruiterJobSummary> jobs
) {
}

