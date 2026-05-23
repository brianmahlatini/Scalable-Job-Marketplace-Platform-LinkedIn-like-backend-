package com.marketplace.jobmarketplace.recruiter;

import com.marketplace.jobmarketplace.application.ApplicationRepository;
import com.marketplace.jobmarketplace.job.Job;
import com.marketplace.jobmarketplace.job.JobRepository;
import com.marketplace.jobmarketplace.job.JobStatus;
import jakarta.persistence.EntityNotFoundException;
import java.util.UUID;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RecruiterDashboardService {
    private final RecruiterRepository recruiters;
    private final JobRepository jobs;
    private final ApplicationRepository applications;

    public RecruiterDashboardService(
            RecruiterRepository recruiters,
            JobRepository jobs,
            ApplicationRepository applications
    ) {
        this.recruiters = recruiters;
        this.jobs = jobs;
        this.applications = applications;
    }

    @Cacheable(cacheNames = "recruiter-dashboard", key = "#recruiterId")
    @Transactional(readOnly = true)
    public DashboardResponse dashboard(UUID recruiterId) {
        Recruiter recruiter = recruiters.findById(recruiterId)
                .orElseThrow(() -> new EntityNotFoundException("Recruiter not found: " + recruiterId));

        var recruiterJobs = jobs.findByRecruiterId(recruiterId);
        int openJobs = (int) recruiterJobs.stream().filter(job -> job.getStatus() == JobStatus.OPEN).count();
        long totalApplications = applications.countByJobRecruiterId(recruiterId);

        return new DashboardResponse(
                recruiter.getId(),
                recruiter.getCompanyName(),
                openJobs,
                totalApplications,
                recruiterJobs.stream().map(this::summary).toList()
        );
    }

    private RecruiterJobSummary summary(Job job) {
        return new RecruiterJobSummary(
                job.getId(),
                job.getTitle(),
                job.getLocation(),
                job.getStatus(),
                job.getSkills()
        );
    }
}

