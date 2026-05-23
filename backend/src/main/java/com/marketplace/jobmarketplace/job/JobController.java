package com.marketplace.jobmarketplace.job;

import com.marketplace.jobmarketplace.job.dto.CreateJobRequest;
import com.marketplace.jobmarketplace.job.dto.JobResponse;
import com.marketplace.jobmarketplace.job.dto.JobSearchResponse;
import com.marketplace.jobmarketplace.search.JobSearchService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/jobs")
public class JobController {
    private final JobService jobService;
    private final JobSearchService searchService;

    public JobController(JobService jobService, JobSearchService searchService) {
        this.jobService = jobService;
        this.searchService = searchService;
    }

    @PostMapping
    JobResponse create(@Valid @RequestBody CreateJobRequest request) {
        return JobResponse.from(jobService.create(request));
    }

    @GetMapping("/{id}")
    JobResponse get(@PathVariable UUID id) {
        return JobResponse.from(jobService.get(id));
    }

    @GetMapping
    List<JobSearchResponse> search(
            @RequestParam(defaultValue = "") String q,
            @RequestParam(required = false) String skill,
            @RequestParam(required = false) String location,
            @RequestParam(required = false) WorkplaceType workplaceType
    ) {
        return searchService.search(q, skill, location, workplaceType);
    }
}

