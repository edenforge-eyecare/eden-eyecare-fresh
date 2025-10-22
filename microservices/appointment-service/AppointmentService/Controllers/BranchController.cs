using Microsoft.AspNetCore.Mvc;
using AppointmentService.Services;

namespace AppointmentService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BranchController : ControllerBase
{
    private readonly BranchService _branchService;
    private readonly ILogger<BranchController> _logger;

    public BranchController(BranchService branchService, ILogger<BranchController> logger)
    {
        _branchService = branchService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllBranches()
    {
        try
        {
            var branches = await _branchService.GetAllBranchesAsync();
            return Ok(new { success = true, data = branches });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in GetAllBranches");
            return StatusCode(500, new { success = false, message = "Error fetching branches" });
        }
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetBranchById(int id)
    {
        try
        {
            var branch = await _branchService.GetBranchByIdAsync(id);
            if (branch == null)
            {
                return NotFound(new { success = false, message = "Branch not found" });
            }
            return Ok(new { success = true, data = branch });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in GetBranchById {Id}", id);
            return StatusCode(500, new { success = false, message = "Error fetching branch" });
        }
    }

    [HttpGet("{id}/doctors")]
    public async Task<IActionResult> GetBranchDoctors(int id)
    {
        try
        {
            var doctors = await _branchService.GetBranchDoctorsAsync(id);
            return Ok(new { success = true, data = doctors });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in GetBranchDoctors {Id}", id);
            return StatusCode(500, new { success = false, message = "Error fetching branch doctors" });
        }
    }
}
