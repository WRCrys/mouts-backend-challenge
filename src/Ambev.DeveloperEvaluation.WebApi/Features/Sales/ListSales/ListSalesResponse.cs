namespace Ambev.DeveloperEvaluation.WebApi.Features.Sales.ListSales;

/// <summary>
/// API response model for a single sale entry in the paginated list.
/// </summary>
public class ListSalesResponse
{
    /// <summary>Gets or sets the sale's unique identifier.</summary>
    public Guid Id { get; set; }

    /// <summary>Gets or sets the sale number.</summary>
    public string SaleNumber { get; set; } = string.Empty;

    /// <summary>Gets or sets the UTC date the sale was made.</summary>
    public DateTime SaleDate { get; set; }

    /// <summary>Gets or sets the denormalized customer name.</summary>
    public string CustomerName { get; set; } = string.Empty;

    /// <summary>Gets or sets the denormalized branch name.</summary>
    public string BranchName { get; set; } = string.Empty;

    /// <summary>Gets or sets the computed total sale amount.</summary>
    public decimal TotalAmount { get; set; }

    /// <summary>Gets or sets a value indicating whether the sale is cancelled.</summary>
    public bool IsCancelled { get; set; }

    /// <summary>Gets or sets the total number of line items in the sale.</summary>
    public int ItemCount { get; set; }
}
