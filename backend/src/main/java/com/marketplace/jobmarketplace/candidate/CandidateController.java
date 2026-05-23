package com.marketplace.jobmarketplace.candidate;

import com.marketplace.jobmarketplace.candidate.dto.CandidateResponse;
import com.marketplace.jobmarketplace.candidate.dto.UpsertCandidateRequest;
import com.marketplace.jobmarketplace.matching.CandidateMatchResponse;
import com.marketplace.jobmarketplace.matching.MatchingService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/candidates")
public class CandidateController {
    private final CandidateService candidateService;
    private final MatchingService matchingService;

    public CandidateController(CandidateService candidateService, MatchingService matchingService) {
        this.candidateService = candidateService;
        this.matchingService = matchingService;
    }

    @PostMapping
    CandidateResponse create(@Valid @RequestBody UpsertCandidateRequest request) {
        return CandidateResponse.from(candidateService.create(request));
    }

    @PutMapping("/{id}")
    CandidateResponse update(@PathVariable UUID id, @Valid @RequestBody UpsertCandidateRequest request) {
        return CandidateResponse.from(candidateService.update(id, request));
    }

    @GetMapping("/{id}")
    CandidateResponse get(@PathVariable UUID id) {
        return CandidateResponse.from(candidateService.get(id));
    }

    @GetMapping("/{id}/matches")
    List<CandidateMatchResponse> matches(@PathVariable UUID id) {
        return matchingService.matchesFor(id);
    }
}

