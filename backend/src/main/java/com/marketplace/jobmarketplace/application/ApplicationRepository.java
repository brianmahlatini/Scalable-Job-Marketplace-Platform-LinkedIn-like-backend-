package com.marketplace.jobmarketplace.application;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<JobApplication, UUID> {
    boolean existsByJobIdAndCandidateId(UUID jobId, UUID candidateId);

    @EntityGraph(attributePaths = {"job", "candidate", "candidate.skills"})
    List<JobApplication> findByJobId(UUID jobId);

    long countByJobRecruiterId(UUID recruiterId);
}

