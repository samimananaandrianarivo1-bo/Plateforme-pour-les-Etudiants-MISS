package com.aemiss.service;

import com.aemiss.dto.EventDto;
import java.util.List;

public interface EventService {
    List<EventDto> getAllEvents();
    List<EventDto> getUpcomingEvents();
    List<EventDto> getPastEvents();
    EventDto getEventById(Long id);
    EventDto createEvent(EventDto dto, Long creatorUserId);
    EventDto updateEvent(Long id, EventDto dto);
    void deleteEvent(Long id);
    void registerMemberToEvent(Long eventId, Long memberId);
    void markAttendance(Long eventId, Long memberId, boolean attended);
}
