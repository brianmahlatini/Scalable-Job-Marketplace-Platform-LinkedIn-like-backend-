package com.marketplace.jobmarketplace.job.dto;

import com.marketplace.jobmarketplace.job.WorkplaceType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import java.util.Set;

public record CreateJobRequest(
        @NotBlank String companyName,
        @Email @NotBlank String recruiterEmail,
        @NotBlank String title,
        @NotBlank String description,
        @NotBlank String location,
        @NotNull WorkplaceType workplaceType,
        Integer minSalary,
        Integer maxSalary,
        @NotEmpty @Size(max = 12) Set<@NotBlank String> skills
) {
}

