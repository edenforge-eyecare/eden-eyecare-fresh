using AppointmentService.Helpers;
using AppointmentService.Models;

namespace AppointmentService.Services;

public class AvailabilityService
{
    private readonly DatabaseHelper _db;
    private readonly ILogger<AvailabilityService> _logger;

    public AvailabilityService(DatabaseHelper db, ILogger<AvailabilityService> logger)
    {
        _db = db;
        _logger = logger;
    }

    public async Task<DailyAvailability?> GetDoctorAvailabilityAsync(string doctorId, int branchId, DateOnly date)
    {
        try
        {
            var doctor = await GetDoctorInfoAsync(doctorId);
            if (doctor == null) return null;

            var schedule = await GetDoctorScheduleAsync(doctorId, branchId, date.DayOfWeek);
            if (schedule == null) return null;

            // Check for holidays/exceptions
            var exception = await GetScheduleExceptionAsync(doctorId, branchId, date);
            if (exception != null && exception.IsBlocked)
            {
                // Doctor is unavailable on this date
                return new DailyAvailability
                {
                    Date = date,
                    DoctorId = doctorId,
                    BranchId = branchId,
                    DoctorName = doctor.FullName,
                    Specialty = doctor.Specialty
                };
            }

            // Get already booked slots
            var bookedSlots = await GetBookedSlotsAsync(doctorId, branchId, date);
            
            // Generate time slots with availability
            var slots = GenerateTimeSlots(schedule.StartTimeOnly, schedule.EndTimeOnly, schedule.SlotDurationMinutes, bookedSlots);

            var availability = new DailyAvailability
            {
                Date = date,
                DoctorId = doctorId,
                BranchId = branchId,
                DoctorName = doctor.FullName,
                Specialty = doctor.Specialty
            };

            foreach (var slot in slots)
            {
                var hour = TimeOnly.Parse(slot.StartTime).Hour;
                if (hour < 12)
                    availability.MorningSlots.Add(slot);
                else if (hour < 17)
                    availability.AfternoonSlots.Add(slot);
                else
                    availability.EveningSlots.Add(slot);
            }

            return availability;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting availability for doctor {DoctorId} on {Date}", doctorId, date);
            throw;
        }
    }

    private async Task<Doctor?> GetDoctorInfoAsync(string doctorId)
    {
        const string sql = @"
            SELECT 
                doctor_id as Id, 
                doctor_name as FirstName, 
                '' as LastName, 
                specialization as Specialty, 
                education as Qualification,
                is_active as IsActive
            FROM branch_doctors 
            WHERE doctor_id = @DoctorId AND is_active = true
            LIMIT 1";

        var result = await _db.QueryFirstOrDefaultAsync<Doctor>(sql, new { DoctorId = doctorId });
        if (result != null && !string.IsNullOrEmpty(result.FirstName))
        {
            result.FirstName = result.FirstName;
        }
        return result;
    }

    private async Task<DoctorSchedule?> GetDoctorScheduleAsync(string doctorId, int branchId, DayOfWeek dayOfWeek)
    {
        const string sql = @"
            SELECT 
                id,
                doctor_id as DoctorId,
                branch_id as BranchId,
                day_of_week as DayOfWeek,
                start_time as StartTime,
                end_time as EndTime,
                slot_duration_minutes as SlotDurationMinutes,
                is_active as IsActive
            FROM doctor_schedules 
            WHERE doctor_id = @DoctorId 
              AND branch_id = @BranchId 
              AND day_of_week = @DayOfWeek 
              AND is_active = true";

        return await _db.QueryFirstOrDefaultAsync<DoctorSchedule>(sql, new 
        { 
            DoctorId = doctorId, 
            BranchId = branchId, 
            DayOfWeek = (int)dayOfWeek 
        });
    }

    private async Task<ScheduleException?> GetScheduleExceptionAsync(string doctorId, int branchId, DateOnly date)
    {
        const string sql = @"
            SELECT 
                id as Id,
                doctor_id as DoctorId,
                branch_id as BranchId,
                exception_date as ExceptionDate,
                reason as Reason,
                is_blocked as IsBlocked,
                is_available as IsAvailable,
                created_at as CreatedAt
            FROM schedule_exceptions 
            WHERE doctor_id = @DoctorId 
              AND (branch_id = @BranchId OR branch_id IS NULL)
              AND DATE(exception_date) = @Date::date";

        return await _db.QueryFirstOrDefaultAsync<ScheduleException>(sql, new 
        { 
            DoctorId = doctorId, 
            BranchId = branchId, 
            Date = date.ToString("yyyy-MM-dd")
        });
    }

    private async Task<HashSet<string>> GetBookedSlotsAsync(string doctorId, int branchId, DateOnly date)
    {
        // TODO: Disabled until schema is unified (appointments.doctor_id is integer, but branch_doctors uses varchar "DOC-XXX")
        // Without a reliable mapping between string doctor IDs and numeric IDs, we risk cross-doctor blocking bugs
        // Holiday/exception checking remains fully functional
        return await Task.FromResult(new HashSet<string>());
    }

    private List<TimeSlot> GenerateTimeSlots(TimeOnly startTime, TimeOnly endTime, int slotDurationMinutes, HashSet<string> bookedSlots)
    {
        var slots = new List<TimeSlot>();
        var currentTime = startTime;

        while (currentTime.AddMinutes(slotDurationMinutes) <= endTime)
        {
            var slotEnd = currentTime.AddMinutes(slotDurationMinutes);
            var timeString = currentTime.ToString("HH:mm");
            
            var slot = new TimeSlot
            {
                StartTime = timeString,
                EndTime = slotEnd.ToString("HH:mm"),
                IsAvailable = !bookedSlots.Contains(timeString),
                UnavailableReason = bookedSlots.Contains(timeString) ? "Already booked" : null
            };

            slots.Add(slot);
            currentTime = slotEnd;
        }

        return slots;
    }

    private DailyAvailability CreateEmptyAvailability(string doctorId, int branchId, DateOnly date, string doctorName, string specialty, string reason)
    {
        return new DailyAvailability
        {
            Date = date,
            DoctorId = doctorId,
            BranchId = branchId,
            DoctorName = doctorName,
            Specialty = specialty
        };
    }
}
