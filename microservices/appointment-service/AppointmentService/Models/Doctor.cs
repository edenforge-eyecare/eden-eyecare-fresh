namespace AppointmentService.Models;

public class Doctor
{
    public required string Id { get; set; }
    public required string FirstName { get; set; }
    public required string LastName { get; set; }
    public string? FullName => $"{FirstName} {LastName}";
    public required string Specialty { get; set; }
    public required string Qualification { get; set; }
    public int ExperienceYears { get; set; }
    public string? ProfilePhoto { get; set; }
    public decimal? ConsultationFee { get; set; }
    public bool IsActive { get; set; }
}

public class DoctorAvailabilityResponse
{
    public required string Id { get; set; }
    public required string FullName { get; set; }
    public required string Specialty { get; set; }
    public required string Qualification { get; set; }
    public int ExperienceYears { get; set; }
    public string? ProfilePhoto { get; set; }
    public decimal? ConsultationFee { get; set; }
    public required string BranchName { get; set; }
    public bool IsAvailable { get; set; }
}
