package com.marketplace.jobmarketplace.recruiter;

import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/recruiter/dashboard")
public class RecruiterDashboardController {
    private final RecruiterDashboardService dashboardService;

    public RecruiterDashboardController(RecruiterDashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/{recruiterId}")
    DashboardResponse dashboard(@PathVariable UUID recruiterId) {
        return dashboardService.dashboard(recruiterId);
    }
}

