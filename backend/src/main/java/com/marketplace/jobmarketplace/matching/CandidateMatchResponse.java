package com.marketplace.jobmarketplace.matching;

import com.marketplace.jobmarketplace.job.WorkplaceType;
import java.util.Set;
import java.util.UUID;

public record CandidateMatchResponse(
        UUID jobId,
        String title,
        String companyName,
        String location,
        WorkplaceType workplaceType,
        int score,
        Set<String> matchedSkills
) {
}

