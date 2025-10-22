using AppointmentService.Helpers;
using AppointmentService.Models;

namespace AppointmentService.Services;

public class BranchService
{
    private readonly DatabaseHelper _db;
    private readonly ILogger<BranchService> _logger;

    public BranchService(DatabaseHelper db, ILogger<BranchService> logger)
    {
        _db = db;
        _logger = logger;
    }

    public async Task<IEnumerable<BranchListResponse>> GetAllBranchesAsync()
    {
        try
        {
            const string sql = @"
                SELECT 
                    b.id,
                    b.name as BranchName,
                    b.city,
                    b.address,
                    b.phone,
                    CONCAT(b.timings_start, ' - ', b.timings_end) as WorkingHours,
                    COUNT(DISTINCT bd.doctor_id) as AvailableDoctorsCount
                FROM branches b
                LEFT JOIN branch_doctors bd ON b.id = bd.branch_id AND bd.is_active = true
                WHERE b.is_active = true
                GROUP BY b.id, b.name, b.city, b.address, b.phone, b.timings_start, b.timings_end
                ORDER BY b.name";

            var branches = await _db.QueryAsync<BranchListResponse>(sql);
            return branches;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching branches");
            throw;
        }
    }

    public async Task<Branch?> GetBranchByIdAsync(int branchId)
    {
        try
        {
            const string sql = @"
                SELECT 
                    id, 
                    name as BranchName, 
                    address, 
                    city, 
                    state, 
                    pincode as PostalCode,
                    phone, 
                    email, 
                    CONCAT(timings_start, ' - ', timings_end) as WorkingHours, 
                    is_active as IsActive,
                    created_at as CreatedAt,
                    updated_at as UpdatedAt
                FROM branches 
                WHERE id = @BranchId AND is_active = true";

            var branch = await _db.QueryFirstOrDefaultAsync<Branch>(sql, new { BranchId = branchId });
            return branch;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching branch {BranchId}", branchId);
            throw;
        }
    }

    public async Task<IEnumerable<DoctorAvailabilityResponse>> GetBranchDoctorsAsync(int branchId)
    {
        try
        {
            const string sql = @"
                SELECT DISTINCT
                    bd.doctor_id as id,
                    bd.doctor_name as FullName,
                    bd.specialization as Specialty,
                    bd.education as Qualification,
                    bd.years_experience as ExperienceYears,
                    NULL as ProfilePhoto,
                    bd.consultation_fee as ConsultationFee,
                    b.name as BranchName,
                    bd.is_active as IsAvailable
                FROM branch_doctors bd
                INNER JOIN branches b ON bd.branch_id = b.id
                WHERE bd.branch_id = @BranchId 
                  AND bd.is_active = true
                ORDER BY bd.specialization, bd.doctor_name";

            var doctors = await _db.QueryAsync<DoctorAvailabilityResponse>(sql, new { BranchId = branchId });
            return doctors;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error fetching doctors for branch {BranchId}", branchId);
            throw;
        }
    }
}
