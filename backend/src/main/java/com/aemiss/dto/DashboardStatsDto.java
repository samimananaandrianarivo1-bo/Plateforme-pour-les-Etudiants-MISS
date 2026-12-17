package com.aemiss.dto;

public class DashboardStatsDto {
    private long totalUsers;
    private long totalMembers;
    private long activeMembers;
    private long totalEvents;
    private long upcomingEvents;
    private long totalNews;
    private long totalDocuments;
    private long unreadMessages;

    public DashboardStatsDto() {}

    public DashboardStatsDto(long totalUsers, long totalMembers, long activeMembers,
                             long totalEvents, long upcomingEvents, long totalNews,
                             long totalDocuments, long unreadMessages) {
        this.totalUsers = totalUsers;
        this.totalMembers = totalMembers;
        this.activeMembers = activeMembers;
        this.totalEvents = totalEvents;
        this.upcomingEvents = upcomingEvents;
        this.totalNews = totalNews;
        this.totalDocuments = totalDocuments;
        this.unreadMessages = unreadMessages;
    }

    public long getTotalUsers() { return totalUsers; }
    public void setTotalUsers(long totalUsers) { this.totalUsers = totalUsers; }
    public long getTotalMembers() { return totalMembers; }
    public void setTotalMembers(long totalMembers) { this.totalMembers = totalMembers; }
    public long getActiveMembers() { return activeMembers; }
    public void setActiveMembers(long activeMembers) { this.activeMembers = activeMembers; }
    public long getTotalEvents() { return totalEvents; }
    public void setTotalEvents(long totalEvents) { this.totalEvents = totalEvents; }
    public long getUpcomingEvents() { return upcomingEvents; }
    public void setUpcomingEvents(long upcomingEvents) { this.upcomingEvents = upcomingEvents; }
    public long getTotalNews() { return totalNews; }
    public void setTotalNews(long totalNews) { this.totalNews = totalNews; }
    public long getTotalDocuments() { return totalDocuments; }
    public void setTotalDocuments(long totalDocuments) { this.totalDocuments = totalDocuments; }
    public long getUnreadMessages() { return unreadMessages; }
    public void setUnreadMessages(long unreadMessages) { this.unreadMessages = unreadMessages; }
}
