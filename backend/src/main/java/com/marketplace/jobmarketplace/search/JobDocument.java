package com.marketplace.jobmarketplace.search;

import com.marketplace.jobmarketplace.job.JobStatus;
import com.marketplace.jobmarketplace.job.WorkplaceType;
import java.util.Set;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.elasticsearch.annotations.Document;
import org.springframework.data.elasticsearch.annotations.Field;
import org.springframework.data.elasticsearch.annotations.FieldType;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Document(indexName = "jobs")
public class JobDocument {
    @Id
    private UUID id;

    @Field(type = FieldType.Keyword)
    private UUID recruiterId;

    @Field(type = FieldType.Text)
    private String companyName;

    @Field(type = FieldType.Text)
    private String title;

    @Field(type = FieldType.Text)
    private String description;

    @Field(type = FieldType.Keyword)
    private String location;

    @Field(type = FieldType.Keyword)
    private WorkplaceType workplaceType;

    private Integer minSalary;
    private Integer maxSalary;

    @Field(type = FieldType.Keyword)
    private JobStatus status;

    @Field(type = FieldType.Keyword)
    private Set<String> skills;
}

