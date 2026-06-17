package com.teknowxa.audit.config;

import com.teknowxa.audit.service.ApiMonitorService;
import jakarta.servlet.*;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.web.util.ContentCachingRequestWrapper;
import org.springframework.web.util.ContentCachingResponseWrapper;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.UUID;

@Component
@Order(1)
@RequiredArgsConstructor
@Slf4j
public class ApiLoggingFilter implements Filter {

    private final ApiMonitorService apiMonitorService;

    private static final String[] SKIP_PATHS = {
        "/actuator", "/swagger-ui", "/v3/api-docs", "/ws"
    };

    @Override
    public void doFilter(ServletRequest request, ServletResponse response,
                         FilterChain chain) throws IOException, ServletException {

        HttpServletRequest  httpReq  = (HttpServletRequest)  request;
        HttpServletResponse httpResp = (HttpServletResponse) response;

        // Skip non-API and health check paths
        String path = httpReq.getRequestURI();
        for (String skip : SKIP_PATHS) {
            if (path.startsWith(skip)) {
                chain.doFilter(request, response);
                return;
            }
        }

        ContentCachingRequestWrapper  wrappedReq  = new ContentCachingRequestWrapper(httpReq);
        ContentCachingResponseWrapper wrappedResp = new ContentCachingResponseWrapper(httpResp);

        long startTime = System.currentTimeMillis();
        String errorMessage = null;

        try {
            chain.doFilter(wrappedReq, wrappedResp);
        } catch (Exception e) {
            errorMessage = e.getMessage();
            throw e;
        } finally {
            long responseTimeMs = System.currentTimeMillis() - startTime;
            int  statusCode     = wrappedResp.getStatus();

            String requestBody  = getBody(wrappedReq.getContentAsByteArray());
            String responseBody = getBody(wrappedResp.getContentAsByteArray());

            // Mask sensitive fields
            requestBody = maskSensitiveData(requestBody);

            // Extract user ID from request attribute (set by JWT filter)
            UUID userId = null;
            Object userIdAttr = httpReq.getAttribute("userId");
            if (userIdAttr != null) {
                try { userId = UUID.fromString(userIdAttr.toString()); } catch (Exception ignored) {}
            }

            apiMonitorService.logApiCall(
                path,
                httpReq.getMethod(),
                statusCode,
                responseTimeMs,
                requestBody,
                statusCode >= 400 ? responseBody : null,  // Only log response body on errors
                getClientIp(httpReq),
                userId,
                errorMessage
            );

            wrappedResp.copyBodyToResponse();
        }
    }

    private String getBody(byte[] content) {
        if (content == null || content.length == 0) return null;
        String body = new String(content, StandardCharsets.UTF_8);
        return body.length() > 4000 ? body.substring(0, 4000) + "...[truncated]" : body;
    }

    private String maskSensitiveData(String body) {
        if (body == null) return null;
        return body
            .replaceAll("\"password\"\\s*:\\s*\"[^\"]*\"", "\"password\":\"***\"")
            .replaceAll("\"token\"\\s*:\\s*\"[^\"]*\"", "\"token\":\"***\"")
            .replaceAll("\"secret\"\\s*:\\s*\"[^\"]*\"", "\"secret\":\"***\"");
    }

    private String getClientIp(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader != null) return xfHeader.split(",")[0].trim();
        return request.getRemoteAddr();
    }
}