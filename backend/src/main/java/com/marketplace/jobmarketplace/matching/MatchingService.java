package com.marketplace.jobmarketplace.matching;

import com.marketplace.jobmarketplace.candidate.Candidate;
import com.marketplace.jobmarketplace.candidate.CandidateService;
import com.marketplace.jobmarketplace.job.Job;
import com.marketplace.jobmarketplace.job.JobRepository;
import com.marketplace.jobmarketplace.job.JobStatus;
import com.marketplace.jobmarketplace.job.WorkplaceType;
import java.util.Comparator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MatchingService {
    private final CandidateService candidateService;
    private final JobRepository jobs;

    public MatchingService(CandidateService candidateService, JobRepository jobs) {
        this.candidateService = candidateService;
        this.jobs = jobs;
    }

    @Transactional(readOnly = true)
    public List<CandidateMatchResponse> matchesFor(UUID candidateId) {
        Candidate candidate = candidateService.get(candidateId);
        Set<String> candidateSkills = candidate.getSkills().stream().map(this::normalize).collect(Collectors.toSet());

        return jobs.findAll().stream()
                .filter(job -> job.getStatus() == JobStatus.OPEN)
                .map(job -> toMatch(candidate, candidateSkills, job))
                .filter(match -> match.score() >= 20)
                .sorted(Comparator.comparingInt(CandidateMatchResponse::score).reversed())
                .limit(10)
                .toList();
    }

    private CandidateMatchResponse toMatch(Candidate candidate, Set<String> candidateSkills, Job job) {
        Set<String> matchedSkills = job.getSkills().stream()
                .filter(skill -> candidateSkills.contains(normalize(skill)))
                .collect(Collectors.toCollection(LinkedHashSet::new));

        int score = matchedSkills.size() * 25;
        if (normalize(job.getLocation()).equals(normalize(candidate.getLocation()))) {
            score += 15;
        }
        if (candidate.isOpenToRemote() && job.getWorkplaceType() == WorkplaceType.REMOTE) {
            score += 10;
        }
        if (candidate.getDesiredSalary() != null && job.getMaxSalary() != null
                && candidate.getDesiredSalary() <= job.getMaxSalary()) {
            score += 10;
        }

        return new CandidateMatchResponse(
                job.getId(),
                job.getTitle(),
                job.getRecruiter().getCompanyName(),
                job.getLocation(),
                job.getWorkplaceType(),
                Math.min(score, 100),
                matchedSkills
        );
    }

    private String normalize(String value) {
        return value == null ? "" : value.toLowerCase(Locale.ROOT).trim();
    }
}

