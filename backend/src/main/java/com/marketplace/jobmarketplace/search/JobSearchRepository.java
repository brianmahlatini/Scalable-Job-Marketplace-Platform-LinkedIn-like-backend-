package com.marketplace.jobmarketplace.search;

import com.marketplace.jobmarketplace.job.JobStatus;
import java.util.List;
import java.util.UUID;
import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

public interface JobSearchRepository extends ElasticsearchRepository<JobDocument, UUID> {
    List<JobDocument> findByStatus(JobStatus status);
}

