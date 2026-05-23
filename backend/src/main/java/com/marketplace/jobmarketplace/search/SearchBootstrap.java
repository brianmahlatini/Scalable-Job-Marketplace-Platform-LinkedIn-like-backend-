package com.marketplace.jobmarketplace.search;

import com.marketplace.jobmarketplace.job.JobRepository;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

@Component
class SearchBootstrap implements ApplicationRunner {
    private final JobRepository jobs;
    private final JobSearchIndexer indexer;

    SearchBootstrap(JobRepository jobs, JobSearchIndexer indexer) {
        this.jobs = jobs;
        this.indexer = indexer;
    }

    @Override
    public void run(ApplicationArguments args) {
        jobs.findAll().forEach(indexer::index);
    }
}
