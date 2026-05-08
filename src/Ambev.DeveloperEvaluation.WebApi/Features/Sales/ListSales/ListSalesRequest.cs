namespace Ambev.DeveloperEvaluation.WebApi.Features.Sales.ListSales;

/// <summary>
/// Query parameters for the ListSales endpoint.
/// Supports pagination following the general API specification.
/// </summary>
public class ListSalesRequest
{
    /// <summary>
    /// Gets or sets the 1-based page number. Defaults to 1.
    /// </summary>
    public int Page { get; set; } = 1;

    /// <summary>
    /// Gets or sets the number of records per page. Defaults to 10.
    /// </summary>
    public int PageSize { get; set; } = 10;
}
