package com.marketplace.jobmarketplace.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Component;

@Component
public class NotificationConsumer {
    private static final Logger log = LoggerFactory.getLogger(NotificationConsumer.class);

    @KafkaListener(topics = "${marketplace.topics.notifications}")
    public void handle(NotificationEvent event) {
        log.info("Notification event received type={} recipient={} message={}",
                event.type(), event.recipientId(), event.message());
    }
}

