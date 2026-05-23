package com.marketplace.jobmarketplace.candidate;

import com.marketplace.jobmarketplace.candidate.dto.UpsertCandidateRequest;
import jakarta.persistence.EntityNotFoundException;
import java.time.Clock;
import java.time.Instant;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class CandidateService {
    private final CandidateRepository candidates;
    private final Clock clock;

    public CandidateService(CandidateRepository candidates, Clock clock) {
        this.candidates = candidates;
        this.clock = clock;
    }

    @Transactional
    public Candidate create(UpsertCandidateRequest request) {
        Instant now = Instant.now(clock);
        Candidate candidate = new Candidate();
        candidate.setId(UUID.randomUUID());
        apply(candidate, request);
        candidate.setCreatedAt(now);
        candidate.setUpdatedAt(now);
        return candidates.save(candidate);
    }

    @Transactional
    public Candidate update(UUID id, UpsertCandidateRequest request) {
        Candidate candidate = get(id);
        apply(candidate, request);
        candidate.setUpdatedAt(Instant.now(clock));
        return candidate;
    }

    @Transactional(readOnly = true)
    public Candidate get(UUID id) {
        return candidates.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Candidate not found: " + id));
    }

    private void apply(Candidate candidate, UpsertCandidateRequest request) {
        candidate.setFullName(request.fullName());
        candidate.setHeadline(request.headline());
        candidate.setLocation(request.location());
        candidate.setDesiredSalary(request.desiredSalary());
        candidate.setOpenToRemote(request.openToRemote());
        candidate.getSkills().clear();
        candidate.getSkills().addAll(request.skills());
    }
}

