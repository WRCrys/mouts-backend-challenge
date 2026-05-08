using MediatR;

namespace Ambev.DeveloperEvaluation.Application.Sales.ListSales;

/// <summary>
/// Query command to retrieve a paginated list of sales ordered by sale date descending.
/// </summary>
public class ListSalesCommand : IRequest<ListSalesResult>
{
    /// <summary>
    /// Gets or sets the 1-based page number. Defaults to 1.
    /// </summary>
    public int Page { get; set; } = 1;

    /// <summary>
    /// Gets or sets the number of records per page. Defaults to 10, maximum 100.
    /// </summary>
    public int PageSize { get; set; } = 10;
}
