package com.marketplace.jobmarketplace.search;

import com.marketplace.jobmarketplace.job.Job;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class JobSearchIndexer {
    private static final Logger log = LoggerFactory.getLogger(JobSearchIndexer.class);
    private final JobSearchRepository searchRepository;

    public JobSearchIndexer(JobSearchRepository searchRepository) {
        this.searchRepository = searchRepository;
    }

    public void index(Job job) {
        try {
            searchRepository.save(new JobDocument(
                    job.getId(),
                    job.getRecruiter().getId(),
                    job.getRecruiter().getCompanyName(),
                    job.getTitle(),
                    job.getDescription(),
                    job.getLocation(),
                    job.getWorkplaceType(),
                    job.getMinSalary(),
                    job.getMaxSalary(),
                    job.getStatus(),
                    job.getSkills()
            ));
        } catch (RuntimeException ex) {
            log.warn("Skipping Elasticsearch index for job {}: {}", job.getId(), ex.getMessage());
        }
    }
}
