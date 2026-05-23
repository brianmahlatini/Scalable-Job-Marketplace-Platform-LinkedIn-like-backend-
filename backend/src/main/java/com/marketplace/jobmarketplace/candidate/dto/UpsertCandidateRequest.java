package com.marketplace.jobmarketplace.candidate.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import java.util.Set;

public record UpsertCandidateRequest(
        @NotBlank String fullName,
        @NotBlank String headline,
        @NotBlank String location,
        Integer desiredSalary,
        boolean openToRemote,
        @NotEmpty @Size(max = 16) Set<@NotBlank String> skills
) {
}

