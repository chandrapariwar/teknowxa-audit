package com.teknowxa.audit.controller;

import com.teknowxa.audit.entity.Ticket;
import com.teknowxa.audit.repository.TicketRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/support")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class SupportController {

    private final TicketRepository ticketRepository;

    @GetMapping("/tickets")
    public ResponseEntity<List<Ticket>> getTickets(@RequestParam UUID companyId) {  // ✅ String → UUID
        return ResponseEntity.ok(ticketRepository.findByCompanyId(companyId));
    }

    @PostMapping("/tickets")
    public ResponseEntity<Ticket> createTicket(@RequestBody Ticket ticket) {
        ticket.setStatus("open");
        return ResponseEntity.ok(ticketRepository.save(ticket));
    }
}