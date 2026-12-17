package com.aemiss.service.impl;

import com.aemiss.dto.EventDto;
import com.aemiss.entity.Event;
import com.aemiss.entity.EventRegistration;
import com.aemiss.entity.Member;
import com.aemiss.entity.User;
import com.aemiss.exception.BadRequestException;
import com.aemiss.exception.ResourceNotFoundException;
import com.aemiss.repository.EventRegistrationRepository;
import com.aemiss.repository.EventRepository;
import com.aemiss.repository.MemberRepository;
import com.aemiss.repository.UserRepository;
import com.aemiss.service.EventService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;
    private final EventRegistrationRepository registrationRepository;
    private final MemberRepository memberRepository;
    private final UserRepository userRepository;

    public EventServiceImpl(EventRepository eventRepository,
                            EventRegistrationRepository registrationRepository,
                            MemberRepository memberRepository,
                            UserRepository userRepository) {
        this.eventRepository = eventRepository;
        this.registrationRepository = registrationRepository;
        this.memberRepository = memberRepository;
        this.userRepository = userRepository;
    }

    private EventDto toDto(Event e) {
        EventDto dto = new EventDto();
        dto.setId(e.getId());
        dto.setTitle(e.getTitle());
        dto.setDescription(e.getDescription());
        dto.setLocation(e.getLocation());
        dto.setEventDate(e.getEventDate());
        dto.setImage(e.getImage());
        dto.setCapacity(e.getCapacity());
        dto.setRegisteredCount(registrationRepository.countByEventId(e.getId()));
        return dto;
    }

    @Override
    public List<EventDto> getAllEvents() {
        return eventRepository.findAllByOrderByEventDateDesc().stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<EventDto> getUpcomingEvents() {
        return eventRepository.findByEventDateAfterOrderByEventDateAsc(LocalDateTime.now())
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public List<EventDto> getPastEvents() {
        return eventRepository.findByEventDateBeforeOrderByEventDateDesc(LocalDateTime.now())
                .stream().map(this::toDto).collect(Collectors.toList());
    }

    @Override
    public EventDto getEventById(Long id) {
        return eventRepository.findById(id).map(this::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));
    }

    @Override
    @Transactional
    public EventDto createEvent(EventDto dto, Long creatorUserId) {
        User creator = userRepository.findById(creatorUserId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Event event = new Event();
        event.setTitle(dto.getTitle());
        event.setDescription(dto.getDescription());
        event.setLocation(dto.getLocation());
        event.setEventDate(dto.getEventDate());
        event.setImage(dto.getImage());
        event.setCapacity(dto.getCapacity());
        event.setCreatedBy(creator);
        return toDto(eventRepository.save(event));
    }

    @Override
    @Transactional
    public EventDto updateEvent(Long id, EventDto dto) {
        Event event = eventRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found with id: " + id));
        event.setTitle(dto.getTitle());
        event.setDescription(dto.getDescription());
        event.setLocation(dto.getLocation());
        event.setEventDate(dto.getEventDate());
        if (dto.getImage() != null) event.setImage(dto.getImage());
        event.setCapacity(dto.getCapacity());
        return toDto(eventRepository.save(event));
    }

    @Override
    @Transactional
    public void deleteEvent(Long id) {
        if (!eventRepository.existsById(id)) {
            throw new ResourceNotFoundException("Event not found with id: " + id);
        }
        eventRepository.deleteById(id);
    }

    @Override
    @Transactional
    public void registerMemberToEvent(Long eventId, Long memberId) {
        Event event = eventRepository.findById(eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Event not found"));
        Member member = memberRepository.findById(memberId)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found"));

        if (registrationRepository.existsByMemberIdAndEventId(memberId, eventId)) {
            throw new BadRequestException("Already registered for this event");
        }
        if (event.getCapacity() != null &&
                registrationRepository.countByEventId(eventId) >= event.getCapacity()) {
            throw new BadRequestException("Event has reached its maximum capacity");
        }

        EventRegistration registration = new EventRegistration();
        registration.setEvent(event);
        registration.setMember(member);
        registrationRepository.save(registration);
    }

    @Override
    @Transactional
    public void markAttendance(Long eventId, Long memberId, boolean attended) {
        EventRegistration reg = registrationRepository.findByMemberIdAndEventId(memberId, eventId)
                .orElseThrow(() -> new ResourceNotFoundException("Registration not found"));
        reg.setAttended(attended);
        registrationRepository.save(reg);
    }
}
