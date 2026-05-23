package com.marketplace.jobmarketplace.search;

import com.marketplace.jobmarketplace.job.JobRepository;
import com.marketplace.jobmarketplace.job.JobStatus;
import com.marketplace.jobmarketplace.job.WorkplaceType;
import com.marketplace.jobmarketplace.job.dto.JobSearchResponse;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;

@Service
public class JobSearchService {
    private final JobSearchRepository searchRepository;
    private final JobRepository jobs;

    public JobSearchService(JobSearchRepository searchRepository, JobRepository jobs) {
        this.searchRepository = searchRepository;
        this.jobs = jobs;
    }

    public List<JobSearchResponse> search(String query, String skill, String location, WorkplaceType workplaceType) {
        String q = normalize(query);
        String skillFilter = normalize(skill);
        String locationFilter = normalize(location);

        try {
            return searchRepository.findByStatus(JobStatus.OPEN).stream()
                    .filter(job -> q.isBlank()
                            || normalize(job.getTitle()).contains(q)
                            || normalize(job.getDescription()).contains(q)
                            || normalize(job.getCompanyName()).contains(q))
                    .filter(job -> skillFilter.isBlank()
                            || job.getSkills().stream().map(this::normalize).anyMatch(skillFilter::equals))
                    .filter(job -> locationFilter.isBlank() || normalize(job.getLocation()).contains(locationFilter))
                    .filter(job -> workplaceType == null || job.getWorkplaceType() == workplaceType)
                    .map(job -> new JobSearchResponse(
                            job.getId(),
                            job.getCompanyName(),
                            job.getTitle(),
                            job.getDescription(),
                            job.getLocation(),
                            job.getWorkplaceType(),
                            job.getMinSalary(),
                            job.getMaxSalary(),
                            job.getSkills(),
                            score(job, q, skillFilter)
                    ))
                    .sorted(Comparator.comparingDouble(JobSearchResponse::score).reversed())
                    .toList();
        } catch (RuntimeException ex) {
            return databaseSearch(q, skillFilter, locationFilter, workplaceType);
        }
    }

    private List<JobSearchResponse> databaseSearch(String query, String skill, String location, WorkplaceType workplaceType) {
        return jobs.findAll().stream()
                .filter(job -> job.getStatus() == JobStatus.OPEN)
                .filter(job -> query.isBlank()
                        || normalize(job.getTitle()).contains(query)
                        || normalize(job.getDescription()).contains(query)
                        || normalize(job.getRecruiter().getCompanyName()).contains(query))
                .filter(job -> skill.isBlank()
                        || job.getSkills().stream().map(this::normalize).anyMatch(skill::equals))
                .filter(job -> location.isBlank() || normalize(job.getLocation()).contains(location))
                .filter(job -> workplaceType == null || job.getWorkplaceType() == workplaceType)
                .map(job -> new JobSearchResponse(
                        job.getId(),
                        job.getRecruiter().getCompanyName(),
                        job.getTitle(),
                        job.getDescription(),
                        job.getLocation(),
                        job.getWorkplaceType(),
                        job.getMinSalary(),
                        job.getMaxSalary(),
                        job.getSkills(),
                        1
                ))
                .sorted(Comparator.comparingDouble(JobSearchResponse::score).reversed())
                .toList();
    }

    private double score(JobDocument job, String query, String skill) {
        double score = 1;
        if (!query.isBlank() && normalize(job.getTitle()).contains(query)) {
            score += 3;
        }
        if (!skill.isBlank() && job.getSkills().stream().map(this::normalize).anyMatch(skill::equals)) {
            score += 2;
        }
        return score;
    }

    private String normalize(String value) {
        return value == null ? "" : value.toLowerCase(Locale.ROOT).trim();
    }
}
