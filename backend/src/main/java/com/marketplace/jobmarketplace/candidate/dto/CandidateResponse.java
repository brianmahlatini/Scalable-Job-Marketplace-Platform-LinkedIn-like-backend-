package com.marketplace.jobmarketplace.candidate.dto;

import com.marketplace.jobmarketplace.candidate.Candidate;
import java.util.Set;
import java.util.UUID;

public record CandidateResponse(
        UUID id,
        String fullName,
        String headline,
        String location,
        Integer desiredSalary,
        boolean openToRemote,
        Set<String> skills
) {
    public static CandidateResponse from(Candidate candidate) {
        return new CandidateResponse(
                candidate.getId(),
                candidate.getFullName(),
                candidate.getHeadline(),
                candidate.getLocation(),
                candidate.getDesiredSalary(),
                candidate.isOpenToRemote(),
                candidate.getSkills()
        );
    }
}

