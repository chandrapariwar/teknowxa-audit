package com.teknowxa.audit.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class RabbitMQConfig {

    // Exchange names
    public static final String AUDIT_EXCHANGE       = "audit.exchange";
    public static final String NOTIFICATION_EXCHANGE = "notification.exchange";
    public static final String SECURITY_EXCHANGE    = "security.exchange";

    // Queue names
    public static final String AUDIT_LOG_QUEUE      = "audit.log.queue";
    public static final String NOTIFICATION_QUEUE   = "notification.queue";
    public static final String EMAIL_QUEUE          = "email.queue";
    public static final String SECURITY_EVENT_QUEUE = "security.event.queue";
    public static final String FINDING_QUEUE        = "finding.queue";

    // Routing keys
    public static final String AUDIT_LOG_KEY        = "audit.log";
    public static final String NOTIFICATION_KEY     = "notification.send";
    public static final String EMAIL_KEY            = "email.send";
    public static final String SECURITY_EVENT_KEY   = "security.event";
    public static final String FINDING_KEY          = "finding.create";

    // --- Exchanges ---
    @Bean
    public TopicExchange auditExchange() {
        return new TopicExchange(AUDIT_EXCHANGE);
    }

    @Bean
    public TopicExchange notificationExchange() {
        return new TopicExchange(NOTIFICATION_EXCHANGE);
    }

    @Bean
    public TopicExchange securityExchange() {
        return new TopicExchange(SECURITY_EXCHANGE);
    }

    // --- Queues ---
    @Bean public Queue auditLogQueue()      { return QueueBuilder.durable(AUDIT_LOG_QUEUE).build(); }
    @Bean public Queue notificationQueue()  { return QueueBuilder.durable(NOTIFICATION_QUEUE).build(); }
    @Bean public Queue emailQueue()         { return QueueBuilder.durable(EMAIL_QUEUE).build(); }
    @Bean public Queue securityEventQueue() { return QueueBuilder.durable(SECURITY_EVENT_QUEUE).build(); }
    @Bean public Queue findingQueue()       { return QueueBuilder.durable(FINDING_QUEUE).build(); }

    // --- Bindings ---
    @Bean
    public Binding auditLogBinding() {
        return BindingBuilder.bind(auditLogQueue()).to(auditExchange()).with(AUDIT_LOG_KEY);
    }

    @Bean
    public Binding notificationBinding() {
        return BindingBuilder.bind(notificationQueue()).to(notificationExchange()).with(NOTIFICATION_KEY);
    }

    @Bean
    public Binding emailBinding() {
        return BindingBuilder.bind(emailQueue()).to(notificationExchange()).with(EMAIL_KEY);
    }

    @Bean
    public Binding securityEventBinding() {
        return BindingBuilder.bind(securityEventQueue()).to(securityExchange()).with(SECURITY_EVENT_KEY);
    }

    @Bean
    public Binding findingBinding() {
        return BindingBuilder.bind(findingQueue()).to(auditExchange()).with(FINDING_KEY);
    }

    // --- Message Converter & Template ---
    @Bean
    public MessageConverter jsonMessageConverter() {
        return new Jackson2JsonMessageConverter();
    }

    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory) {
        RabbitTemplate template = new RabbitTemplate(connectionFactory);
        template.setMessageConverter(jsonMessageConverter());
        return template;
    }
}