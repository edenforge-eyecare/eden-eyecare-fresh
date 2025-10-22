namespace AppointmentService.Models;

public class DoctorSchedule
{
    public int Id { get; set; }
    public required string DoctorId { get; set; }
    public int BranchId { get; set; }
    public int DayOfWeek { get; set; }
    public required string StartTime { get; set; }
    public required string EndTime { get; set; }
    public TimeOnly StartTimeOnly => TimeOnly.Parse(StartTime);
    public TimeOnly EndTimeOnly => TimeOnly.Parse(EndTime);
    public int SlotDurationMinutes { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class ScheduleException
{
    public int Id { get; set; }
    public required string DoctorId { get; set; }
    public int? BranchId { get; set; }
    public DateTime ExceptionDate { get; set; }
    public string? Reason { get; set; }
    public bool IsBlocked { get; set; }
    public bool IsAvailable { get; set; }
    public DateTime? CreatedAt { get; set; }
}

public class TimeSlot
{
    public required string StartTime { get; set; }
    public required string EndTime { get; set; }
    public bool IsAvailable { get; set; }
    public string? UnavailableReason { get; set; }
}

public class DailyAvailability
{
    public DateOnly Date { get; set; }
    public required string DoctorId { get; set; }
    public int BranchId { get; set; }
    public required string DoctorName { get; set; }
    public required string Specialty { get; set; }
    public List<TimeSlot> MorningSlots { get; set; } = new();
    public List<TimeSlot> AfternoonSlots { get; set; } = new();
    public List<TimeSlot> EveningSlots { get; set; } = new();
}
