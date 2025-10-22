using Microsoft.AspNetCore.Mvc;
using AppointmentService.Services;

namespace AppointmentService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AvailabilityController : ControllerBase
{
    private readonly AvailabilityService _availabilityService;
    private readonly ILogger<AvailabilityController> _logger;

    public AvailabilityController(AvailabilityService availabilityService, ILogger<AvailabilityController> logger)
    {
        _availabilityService = availabilityService;
        _logger = logger;
    }

    [HttpGet("doctor/{doctorId}")]
    public async Task<IActionResult> GetDoctorAvailability(
        string doctorId,
        [FromQuery] int branchId,
        [FromQuery] string date)
    {
        try
        {
            if (!DateOnly.TryParse(date, out var appointmentDate))
            {
                return BadRequest(new { success = false, message = "Invalid date format. Use YYYY-MM-DD" });
            }

            var availability = await _availabilityService.GetDoctorAvailabilityAsync(doctorId, branchId, appointmentDate);
            
            if (availability == null)
            {
                return NotFound(new { success = false, message = "Doctor schedule not found for the specified date" });
            }

            return Ok(new { success = true, data = availability });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in GetDoctorAvailability");
            return StatusCode(500, new { success = false, message = "Error fetching availability" });
        }
    }
}
