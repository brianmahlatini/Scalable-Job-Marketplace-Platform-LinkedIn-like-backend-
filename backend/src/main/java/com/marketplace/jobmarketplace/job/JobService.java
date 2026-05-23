package com.marketplace.jobmarketplace.job;

import com.marketplace.jobmarketplace.job.dto.CreateJobRequest;
import com.marketplace.jobmarketplace.notification.NotificationEvent;
import com.marketplace.jobmarketplace.notification.NotificationPublisher;
import com.marketplace.jobmarketplace.recruiter.Recruiter;
import com.marketplace.jobmarketplace.recruiter.RecruiterRepository;
import com.marketplace.jobmarketplace.search.JobSearchIndexer;
import jakarta.persistence.EntityNotFoundException;
import java.time.Clock;
import java.time.Instant;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class JobService {
    private final JobRepository jobs;
    private final RecruiterRepository recruiters;
    private final JobSearchIndexer indexer;
    private final NotificationPublisher notificationPublisher;
    private final Clock clock;

    public JobService(
            JobRepository jobs,
            RecruiterRepository recruiters,
            JobSearchIndexer indexer,
            NotificationPublisher notificationPublisher,
            Clock clock
    ) {
        this.jobs = jobs;
        this.recruiters = recruiters;
        this.indexer = indexer;
        this.notificationPublisher = notificationPublisher;
        this.clock = clock;
    }

    @Transactional
    public Job create(CreateJobRequest request) {
        Instant now = Instant.now(clock);
        Recruiter recruiter = recruiters.findByContactEmail(request.recruiterEmail())
                .orElseGet(() -> {
                    Recruiter created = new Recruiter();
                    created.setId(UUID.randomUUID());
                    created.setCompanyName(request.companyName());
                    created.setContactEmail(request.recruiterEmail());
                    created.setCreatedAt(now);
                    return recruiters.save(created);
                });

        Job job = new Job();
        job.setId(UUID.randomUUID());
        job.setRecruiter(recruiter);
        job.setTitle(request.title());
        job.setDescription(request.description());
        job.setLocation(request.location());
        job.setWorkplaceType(request.workplaceType());
        job.setMinSalary(request.minSalary());
        job.setMaxSalary(request.maxSalary());
        job.setStatus(JobStatus.OPEN);
        job.getSkills().addAll(request.skills());
        job.setCreatedAt(now);
        job.setUpdatedAt(now);

        Job saved = jobs.save(job);
        indexer.index(saved);
        notificationPublisher.publish(NotificationEvent.jobPosted(saved.getId(), saved.getTitle()));
        return saved;
    }

    @Transactional(readOnly = true)
    public Job get(UUID id) {
        return jobs.findById(id).orElseThrow(() -> new EntityNotFoundException("Job not found: " + id));
    }
}
