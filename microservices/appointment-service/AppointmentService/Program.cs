using AppointmentService.Helpers;
using AppointmentService.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

builder.Services.AddSingleton<DatabaseHelper>();
builder.Services.AddScoped<BranchService>();
builder.Services.AddScoped<AvailabilityService>();
builder.Services.AddScoped<AppointmentManagementService>();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("AllowAll");

app.MapControllers();

app.MapGet("/", () => new
{
    service = "Appointment Service",
    version = "1.0.0",
    status = "running",
    endpoints = new[]
    {
        "GET /api/branch - List all branches",
        "GET /api/branch/{id} - Get branch details",
        "GET /api/branch/{id}/doctors - Get doctors at branch",
        "GET /api/availability/doctor/{doctorId}?branchId={branchId}&date={date} - Get doctor availability",
        "POST /api/appointment/book - Book appointment",
        "GET /api/appointment?healthId={healthId} - Get patient appointments",
        "GET /api/appointment/{id}?healthId={healthId} - Get appointment details",
        "PUT /api/appointment/{id}/reschedule - Reschedule appointment",
        "PUT /api/appointment/{id}/cancel - Cancel appointment",
        "POST /api/appointment/estimate-cost - Estimate appointment cost"
    }
});

Console.WriteLine("Appointment Service starting on port 8099...");
Console.WriteLine("Swagger UI available at: http://localhost:8099/swagger");

app.Run("http://0.0.0.0:8099");
