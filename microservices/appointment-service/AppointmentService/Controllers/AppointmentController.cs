using Microsoft.AspNetCore.Mvc;
using AppointmentService.Services;
using AppointmentService.Models;

namespace AppointmentService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AppointmentController : ControllerBase
{
    private readonly AppointmentManagementService _appointmentService;
    private readonly ILogger<AppointmentController> _logger;

    public AppointmentController(AppointmentManagementService appointmentService, ILogger<AppointmentController> logger)
    {
        _appointmentService = appointmentService;
        _logger = logger;
    }

    [HttpPost("book")]
    public async Task<IActionResult> BookAppointment([FromBody] BookAppointmentRequest request)
    {
        try
        {
            if (request.AppointmentDate <= DateOnly.FromDateTime(DateTime.Today))
            {
                return BadRequest(new { success = false, message = "Appointment date must be in the future" });
            }

            var (success, message, appointmentId) = await _appointmentService.BookAppointmentAsync(request);
            
            if (!success)
            {
                return BadRequest(new { success = false, message });
            }

            return Ok(new { success = true, message, appointmentId });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in BookAppointment");
            return StatusCode(500, new { success = false, message = "Error booking appointment" });
        }
    }

    [HttpGet]
    public async Task<IActionResult> GetAppointments([FromQuery] string patientId, [FromQuery] string? status = null)
    {
        try
        {
            if (string.IsNullOrEmpty(patientId))
            {
                return BadRequest(new { success = false, message = "Patient ID is required" });
            }

            var appointments = await _appointmentService.GetPatientAppointmentsAsync(patientId, status);
            return Ok(new { success = true, data = appointments });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in GetAppointments");
            return StatusCode(500, new { success = false, message = "Error fetching appointments" });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetAppointmentById(int id, [FromQuery] string patientId)
    {
        try
        {
            if (string.IsNullOrEmpty(patientId))
            {
                return BadRequest(new { success = false, message = "Patient ID is required" });
            }

            var appointment = await _appointmentService.GetAppointmentByIdAsync(id, patientId);
            
            if (appointment == null)
            {
                return NotFound(new { success = false, message = "Appointment not found" });
            }

            return Ok(new { success = true, data = appointment });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in GetAppointmentById");
            return StatusCode(500, new { success = false, message = "Error fetching appointment" });
        }
    }

    [HttpPut("{id}/reschedule")]
    public async Task<IActionResult> RescheduleAppointment(
        int id, 
        [FromQuery] string patientId,
        [FromBody] RescheduleAppointmentRequest request)
    {
        try
        {
            if (string.IsNullOrEmpty(patientId))
            {
                return BadRequest(new { success = false, message = "Patient ID is required" });
            }

            var (success, message) = await _appointmentService.RescheduleAppointmentAsync(id, patientId, request);
            
            if (!success)
            {
                return BadRequest(new { success = false, message });
            }

            return Ok(new { success = true, message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in RescheduleAppointment");
            return StatusCode(500, new { success = false, message = "Error rescheduling appointment" });
        }
    }

    [HttpPut("{id}/cancel")]
    public async Task<IActionResult> CancelAppointment(int id, [FromQuery] string patientId)
    {
        try
        {
            if (string.IsNullOrEmpty(patientId))
            {
                return BadRequest(new { success = false, message = "Patient ID is required" });
            }

            var (success, message) = await _appointmentService.CancelAppointmentAsync(id, patientId);
            
            if (!success)
            {
                return BadRequest(new { success = false, message });
            }

            return Ok(new { success = true, message });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in CancelAppointment");
            return StatusCode(500, new { success = false, message = "Error cancelling appointment" });
        }
    }

    [HttpPost("estimate-cost")]
    public async Task<IActionResult> EstimateCost([FromBody] EstimateCostRequest request)
    {
        try
        {
            var estimate = await _appointmentService.EstimateCostAsync(request);
            return Ok(new { success = true, data = estimate });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in EstimateCost");
            return StatusCode(500, new { success = false, message = "Error estimating cost" });
        }
    }
}
