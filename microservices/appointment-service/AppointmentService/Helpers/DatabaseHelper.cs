using Npgsql;
using Dapper;

namespace AppointmentService.Helpers;

public class DatabaseHelper
{
    private readonly string _connectionString;

    public DatabaseHelper(IConfiguration configuration)
    {
        var connString = configuration.GetConnectionString("DefaultConnection") 
            ?? Environment.GetEnvironmentVariable("DATABASE_URL")
            ?? throw new InvalidOperationException("Database connection string not found");
        
        // Convert PostgreSQL URI format to Npgsql connection string format
        if (connString.StartsWith("postgres://") || connString.StartsWith("postgresql://"))
        {
            _connectionString = ConvertUriToNpgsqlFormat(connString);
        }
        else
        {
            _connectionString = connString;
        }
    }
    
    private string ConvertUriToNpgsqlFormat(string uri)
    {
        try
        {
            // Remove query string parameters if present
            var uriWithoutParams = uri.Split('?')[0];
            var parsedUri = new Uri(uriWithoutParams);
            
            var host = parsedUri.Host;
            var port = parsedUri.Port > 0 ? parsedUri.Port : 5432;
            var database = parsedUri.AbsolutePath.TrimStart('/');
            var userInfo = parsedUri.UserInfo.Split(':');
            var username = userInfo[0];
            var password = userInfo.Length > 1 ? userInfo[1] : "";
            
            return $"Host={host};Port={port};Database={database};Username={username};Password={password};SSL Mode=Require;Trust Server Certificate=true";
        }
        catch (Exception ex)
        {
            throw new InvalidOperationException($"Failed to parse DATABASE_URL: {ex.Message}", ex);
        }
    }

    public async Task<IEnumerable<T>> QueryAsync<T>(string sql, object? parameters = null)
    {
        try
        {
            Console.WriteLine($"[DEBUG] Creating connection with: {_connectionString}");
            using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();
            return await connection.QueryAsync<T>(sql, parameters);
        }
        catch (Exception ex)
        {
            throw new Exception($"Database query error: {ex.Message}", ex);
        }
    }

    public async Task<T?> QueryFirstOrDefaultAsync<T>(string sql, object? parameters = null)
    {
        try
        {
            using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();
            return await connection.QueryFirstOrDefaultAsync<T>(sql, parameters);
        }
        catch (Exception ex)
        {
            throw new Exception($"Database query error: {ex.Message}", ex);
        }
    }

    public async Task<int> ExecuteAsync(string sql, object? parameters = null)
    {
        try
        {
            using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();
            return await connection.ExecuteAsync(sql, parameters);
        }
        catch (Exception ex)
        {
            throw new Exception($"Database execute error: {ex.Message}", ex);
        }
    }

    public async Task<T?> ExecuteScalarAsync<T>(string sql, object? parameters = null)
    {
        try
        {
            using var connection = new NpgsqlConnection(_connectionString);
            await connection.OpenAsync();
            return await connection.ExecuteScalarAsync<T>(sql, parameters);
        }
        catch (Exception ex)
        {
            throw new Exception($"Database scalar error: {ex.Message}", ex);
        }
    }
}
