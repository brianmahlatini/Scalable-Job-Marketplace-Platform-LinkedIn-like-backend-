package com.marketplace.jobmarketplace.application.dto;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record ApplyRequest(
        @NotNull UUID jobId,
        @NotNull UUID candidateId,
        String coverLetter
) {
}

