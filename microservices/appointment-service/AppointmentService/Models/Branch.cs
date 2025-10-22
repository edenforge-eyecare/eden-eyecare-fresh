namespace AppointmentService.Models;

public class Branch
{
    public int Id { get; set; }
    public required string BranchName { get; set; }
    public required string Address { get; set; }
    public required string City { get; set; }
    public required string State { get; set; }
    public required string PostalCode { get; set; }
    public string? Phone { get; set; }
    public string? Email { get; set; }
    public required string WorkingHours { get; set; }
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }
}

public class BranchListResponse
{
    public int Id { get; set; }
    public required string BranchName { get; set; }
    public required string City { get; set; }
    public required string Address { get; set; }
    public string? Phone { get; set; }
    public required string WorkingHours { get; set; }
    public int AvailableDoctorsCount { get; set; }
}
