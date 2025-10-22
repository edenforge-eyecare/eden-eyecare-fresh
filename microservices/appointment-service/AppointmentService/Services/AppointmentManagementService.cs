using AppointmentService.Helpers;
using AppointmentService.Models;

namespace AppointmentService.Services;

public class AppointmentManagementService
{
    private readonly DatabaseHelper _db;
    private readonly ILogger<AppointmentManagementService> _logger;

    public AppointmentManagementService(DatabaseHelper db, ILogger<AppointmentManagementService> logger)
    {
        _db = db;
        _logger = logger;
    }

    public async Task<(bool success, string message, int? appointmentId)> BookAppointmentAsync(BookAppointmentRequest request)
    {
        try
        {
            if (request.AppointmentDate <= DateOnly.FromDateTime(DateTime.Today))
            {
                return (false, "Appointment date must be in the future", null);
            }

            var isSlotAvailable = await CheckSlotAvailabilityAsync(
                request.DoctorId, 
                request.BranchId, 
                request.AppointmentDate, 
                request.AppointmentTime
            );

            if (!isSlotAvailable)
            {
                return (false, "Selected time slot is not available", null);
            }

            var cost = await CalculateCostAsync(request.DoctorId, request.PatientType, request.BranchId);

            const string sql = @"
                INSERT INTO appointments (
                    patient_id, doctor_id, branch_id,
                    appointment_date, appointment_time, status,
                    patient_type_at_booking, appointment_category,
                    estimated_cost, scheme_discount, patient_payable,
                    reason, notes, created_at, updated_at
                ) VALUES (
                    @PatientId, @DoctorId, @BranchId,
                    @AppointmentDate::timestamp, @AppointmentTime, 'scheduled',
                    @PatientType, 'OP',
                    @EstimatedCost, @SchemeDiscount, @PatientPayable,
                    @Reason, @Notes, NOW(), NOW()
                )
                RETURNING id";

            var appointmentId = await _db.ExecuteScalarAsync<int>(sql, new
            {
                PatientId = request.PatientId,
                request.DoctorId,
                request.BranchId,
                AppointmentDate = request.AppointmentDate.ToDateTime(TimeOnly.MinValue),
                AppointmentTime = request.AppointmentTime.ToString("HH:mm"),
                request.PatientType,
                EstimatedCost = cost.ServiceCharge,
                SchemeDiscount = cost.SchemeDiscount,
                PatientPayable = cost.PatientPayable,
                request.Reason,
                request.Notes
            });

            return (true, "Appointment booked successfully", appointmentId);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error booking appointment for {PatientId}", request.PatientId);
            return (false, $"Error booking appointment: {ex.Message}", null);
        }
    }

    public async Task<IEnumerable<AppointmentDetailsResponse>> GetPatientAppointmentsAsync(string patientId, string? status = null)
    {
        try
        {
            var sql = @"
                SELECT 
                    a.id,
                    a.patient_id as PatientId,
                    CONCAT(d.first_name, ' ', d.last_name) as DoctorName,
                    d.specialization as Specialty,
                    b.name as BranchName,
                    CONCAT(b.address, ', ', b.city) as BranchAddress,
                    a.appointment_date as AppointmentDate,
                    a.appointment_time as AppointmentTime,
                    a.status,
                    a.patient_type_at_booking as PatientTypeAtBooking,
                    a.appointment_category as AppointmentCategory,
                    a.estimated_cost as ServiceCharge,
                    a.scheme_discount as SchemeDiscount,
                    a.patient_payable as PatientPayable,
                    a.reason,
                    a.notes,
                    a.created_at as CreatedAt
                FROM appointments a
                INNER JOIN doctors d ON a.doctor_id = d.id
                INNER JOIN branches b ON a.branch_id = b.id
                WHERE a.patient_id = @PatientId::uuid";

            if (!string.IsNullOrEmpty(status))
            {
                sql += " AND a.status = @Status";
            }

            sql += " ORDER BY a.appointment_date DESC, a.appointment_time DESC";

            var appointments = await _db.QueryAsync<AppointmentDetailsResponse>(sql, new { PatientId = patientId, Status = status });
            return appointments;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching appointments for {PatientId}", patientId);
            throw;
        }
    }

    public async Task<AppointmentDetailsResponse?> GetAppointmentByIdAsync(int appointmentId, string patientId)
    {
        try
        {
            const string sql = @"
                SELECT 
                    a.id,
                    a.patient_id as PatientId,
                    CONCAT(d.first_name, ' ', d.last_name) as DoctorName,
                    d.specialization as Specialty,
                    b.name as BranchName,
                    CONCAT(b.address, ', ', b.city) as BranchAddress,
                    a.appointment_date as AppointmentDate,
                    a.appointment_time as AppointmentTime,
                    a.status,
                    a.patient_type_at_booking as PatientTypeAtBooking,
                    a.appointment_category as AppointmentCategory,
                    a.estimated_cost as ServiceCharge,
                    a.scheme_discount as SchemeDiscount,
                    a.patient_payable as PatientPayable,
                    a.reason,
                    a.notes,
                    a.created_at as CreatedAt
                FROM appointments a
                INNER JOIN doctors d ON a.doctor_id = d.id
                INNER JOIN branches b ON a.branch_id = b.id
                WHERE a.id = @AppointmentId AND a.patient_id = @PatientId::uuid";

            var appointment = await _db.QueryFirstOrDefaultAsync<AppointmentDetailsResponse>(sql, new { AppointmentId = appointmentId, PatientId = patientId });
            return appointment;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching appointment {AppointmentId}", appointmentId);
            throw;
        }
    }

    public async Task<(bool success, string message)> RescheduleAppointmentAsync(int appointmentId, string patientId, RescheduleAppointmentRequest request)
    {
        try
        {
            var appointment = await GetAppointmentByIdAsync(appointmentId, patientId);
            if (appointment == null)
            {
                return (false, "Appointment not found");
            }

            if (appointment.Status == "cancelled" || appointment.Status == "completed")
            {
                return (false, $"Cannot reschedule {appointment.Status} appointment");
            }

            var isSlotAvailable = await CheckSlotAvailabilityAsync(
                0,
                0, 
                request.NewAppointmentDate, 
                request.NewAppointmentTime,
                appointmentId
            );

            if (!isSlotAvailable)
            {
                return (false, "Selected time slot is not available");
            }

            const string sql = @"
                UPDATE appointments 
                SET appointment_date = @NewDate,
                    appointment_time = @NewTime,
                    updated_at = NOW()
                WHERE id = @AppointmentId AND patient_id = @PatientId::uuid";

            await _db.ExecuteAsync(sql, new
            {
                NewDate = request.NewAppointmentDate.ToDateTime(TimeOnly.MinValue),
                NewTime = request.NewAppointmentTime.ToString("HH:mm"),
                AppointmentId = appointmentId,
                PatientId = patientId
            });

            return (true, "Appointment rescheduled successfully");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error rescheduling appointment {AppointmentId}", appointmentId);
            return (false, $"Error rescheduling appointment: {ex.Message}");
        }
    }

    public async Task<(bool success, string message)> CancelAppointmentAsync(int appointmentId, string patientId)
    {
        try
        {
            const string sql = @"
                UPDATE appointments 
                SET status = 'cancelled',
                    updated_at = NOW()
                WHERE id = @AppointmentId 
                  AND patient_id = @PatientId::uuid 
                  AND status = 'scheduled'";

            var rowsAffected = await _db.ExecuteAsync(sql, new { AppointmentId = appointmentId, PatientId = patientId });

            if (rowsAffected == 0)
            {
                return (false, "Appointment not found or cannot be cancelled");
            }

            return (true, "Appointment cancelled successfully");
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error cancelling appointment {AppointmentId}", appointmentId);
            return (false, $"Error cancelling appointment: {ex.Message}");
        }
    }

    public async Task<CostEstimateResponse> EstimateCostAsync(EstimateCostRequest request)
    {
        return await CalculateCostAsync(request.DoctorId, request.PatientType, request.BranchId);
    }

    private async Task<bool> CheckSlotAvailabilityAsync(int doctorId, int branchId, DateOnly date, TimeOnly time, int? excludeAppointmentId = null)
    {
        var sql = @"
            SELECT COUNT(*) 
            FROM appointments 
            WHERE doctor_id = @DoctorId 
              AND branch_id = @BranchId 
              AND appointment_date = @Date 
              AND appointment_time = @Time 
              AND status NOT IN ('cancelled', 'no-show')";

        if (excludeAppointmentId.HasValue)
        {
            sql += " AND id != @ExcludeId";
        }

        var count = await _db.ExecuteScalarAsync<int>(sql, new
        {
            DoctorId = doctorId,
            BranchId = branchId,
            Date = date,
            Time = time,
            ExcludeId = excludeAppointmentId
        });

        return count == 0;
    }

    private async Task<CostEstimateResponse> CalculateCostAsync(int doctorId, string patientType, int branchId)
    {
        var baseCharge = 500m;

        var doctorPricing = await _db.QueryFirstOrDefaultAsync<decimal?>(
            "SELECT op_consultation_fee FROM doctor_pricing WHERE doctor_id = @DoctorId AND is_active = true",
            new { DoctorId = doctorId }
        );

        var serviceCharge = doctorPricing ?? baseCharge;

        var (schemeDiscount, patientPayable, discountReason) = patientType.ToLower() switch
        {
            "aarogyasri" or "cghs" or "echs" or "railways" => (serviceCharge, 0m, $"100% covered by {patientType}"),
            "insurance" => (serviceCharge * 0.8m, serviceCharge * 0.2m, "80% covered by insurance (subject to pre-authorization)"),
            "tpa" => (serviceCharge * 0.7m, serviceCharge * 0.3m, "70% covered by TPA (subject to pre-authorization)"),
            _ => (0m, serviceCharge, "Full payment")
        };

        return new CostEstimateResponse
        {
            ServiceCharge = serviceCharge,
            SchemeDiscount = schemeDiscount,
            PatientPayable = patientPayable,
            PatientType = patientType,
            DiscountReason = discountReason
        };
    }
}
