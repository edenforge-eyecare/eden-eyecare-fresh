namespace AppointmentService.Models;

public class Appointment
{
    public int Id { get; set; }
    public required string PatientId { get; set; }
    public int DoctorId { get; set; }
    public int BranchId { get; set; }
    public required string Specialty { get; set; }
    public DateOnly AppointmentDate { get; set; }
    public TimeOnly AppointmentTime { get; set; }
    public required string Status { get; set; }
    public required string PatientTypeAtBooking { get; set; }
    public required string AppointmentCategory { get; set; }
    public decimal? ServiceCharge { get; set; }
    public decimal? SchemeDiscount { get; set; }
    public decimal? PatientPayable { get; set; }
    public string? Reason { get; set; }
    public string? Notes { get; set; }
    public string? BookedByStaffId { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class AppointmentDetailsResponse
{
    public int Id { get; set; }
    public required string PatientId { get; set; }
    public required string DoctorName { get; set; }
    public required string Specialty { get; set; }
    public required string BranchName { get; set; }
    public required string BranchAddress { get; set; }
    public DateOnly AppointmentDate { get; set; }
    public TimeOnly AppointmentTime { get; set; }
    public required string Status { get; set; }
    public required string PatientTypeAtBooking { get; set; }
    public required string AppointmentCategory { get; set; }
    public decimal? ServiceCharge { get; set; }
    public decimal? SchemeDiscount { get; set; }
    public decimal? PatientPayable { get; set; }
    public string? Reason { get; set; }
    public string? Notes { get; set; }
    public DateTime CreatedAt { get; set; }
}

public class BookAppointmentRequest
{
    public required string PatientId { get; set; }
    public int DoctorId { get; set; }
    public int BranchId { get; set; }
    public DateOnly AppointmentDate { get; set; }
    public TimeOnly AppointmentTime { get; set; }
    public required string PatientType { get; set; }
    public string? Reason { get; set; }
    public string? Notes { get; set; }
}

public class RescheduleAppointmentRequest
{
    public DateOnly NewAppointmentDate { get; set; }
    public TimeOnly NewAppointmentTime { get; set; }
}

public class EstimateCostRequest
{
    public int DoctorId { get; set; }
    public required string PatientType { get; set; }
    public int BranchId { get; set; }
}

public class CostEstimateResponse
{
    public decimal ServiceCharge { get; set; }
    public decimal SchemeDiscount { get; set; }
    public decimal PatientPayable { get; set; }
    public required string PatientType { get; set; }
    public required string DiscountReason { get; set; }
}
