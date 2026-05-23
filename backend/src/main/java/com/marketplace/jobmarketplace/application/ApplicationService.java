package com.marketplace.jobmarketplace.application;

import com.marketplace.jobmarketplace.application.dto.ApplyRequest;
import com.marketplace.jobmarketplace.candidate.Candidate;
import com.marketplace.jobmarketplace.candidate.CandidateService;
import com.marketplace.jobmarketplace.job.Job;
import com.marketplace.jobmarketplace.job.JobService;
import com.marketplace.jobmarketplace.notification.NotificationEvent;
import com.marketplace.jobmarketplace.notification.NotificationPublisher;
import java.time.Clock;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ApplicationService {
    private final ApplicationRepository applications;
    private final JobService jobService;
    private final CandidateService candidateService;
    private final NotificationPublisher notificationPublisher;
    private final Clock clock;

    public ApplicationService(
            ApplicationRepository applications,
            JobService jobService,
            CandidateService candidateService,
            NotificationPublisher notificationPublisher,
            Clock clock
    ) {
        this.applications = applications;
        this.jobService = jobService;
        this.candidateService = candidateService;
        this.notificationPublisher = notificationPublisher;
        this.clock = clock;
    }

    @Transactional
    public JobApplication apply(ApplyRequest request) {
        if (applications.existsByJobIdAndCandidateId(request.jobId(), request.candidateId())) {
            throw new IllegalStateException("Candidate has already applied to this job");
        }

        Job job = jobService.get(request.jobId());
        Candidate candidate = candidateService.get(request.candidateId());
        Instant now = Instant.now(clock);

        JobApplication application = new JobApplication();
        application.setId(UUID.randomUUID());
        application.setJob(job);
        application.setCandidate(candidate);
        application.setCoverLetter(request.coverLetter());
        application.setStatus(ApplicationStatus.SUBMITTED);
        application.setCreatedAt(now);
        application.setUpdatedAt(now);

        JobApplication saved = applications.save(application);
        notificationPublisher.publish(NotificationEvent.applicationSubmitted(
                saved.getId(),
                job.getRecruiter().getId(),
                candidate.getFullName(),
                job.getTitle()
        ));
        return saved;
    }

    @Transactional(readOnly = true)
    public List<JobApplication> forJob(UUID jobId) {
        return applications.findByJobId(jobId);
    }
}

