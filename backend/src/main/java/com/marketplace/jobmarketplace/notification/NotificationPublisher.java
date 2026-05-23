package com.marketplace.jobmarketplace.notification;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.kafka.core.KafkaTemplate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component
public class NotificationPublisher {
    private static final Logger log = LoggerFactory.getLogger(NotificationPublisher.class);
    private final KafkaTemplate<String, NotificationEvent> kafkaTemplate;
    private final String topic;

    public NotificationPublisher(
            KafkaTemplate<String, NotificationEvent> kafkaTemplate,
            @Value("${marketplace.topics.notifications}") String topic
    ) {
        this.kafkaTemplate = kafkaTemplate;
        this.topic = topic;
    }

    public void publish(NotificationEvent event) {
        try {
            kafkaTemplate.send(topic, event.type(), event);
        } catch (RuntimeException ex) {
            log.warn("Skipping Kafka notification {}: {}", event.type(), ex.getMessage());
        }
    }
}
