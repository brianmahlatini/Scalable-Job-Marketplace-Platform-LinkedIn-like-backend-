package com.marketplace.jobmarketplace.application;

import com.marketplace.jobmarketplace.application.dto.ApplicationResponse;
import com.marketplace.jobmarketplace.application.dto.ApplyRequest;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {
    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    ApplicationResponse apply(@Valid @RequestBody ApplyRequest request) {
        return ApplicationResponse.from(applicationService.apply(request));
    }

    @GetMapping("/jobs/{jobId}")
    List<ApplicationResponse> forJob(@PathVariable UUID jobId) {
        return applicationService.forJob(jobId).stream().map(ApplicationResponse::from).toList();
    }
}

