package com.marketplace.jobmarketplace.job;

import java.util.List;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobRepository extends JpaRepository<Job, UUID> {
    @Override
    @EntityGraph(attributePaths = {"skills", "recruiter"})
    List<Job> findAll();

    @EntityGraph(attributePaths = {"skills", "recruiter"})
    List<Job> findByRecruiterId(UUID recruiterId);
}
