namespace Ambev.DeveloperEvaluation.WebApi.Features.Sales.GetSale;

/// <summary>
/// API response model for the GetSale operation containing full sale details.
/// </summary>
public class GetSaleResponse
{
    /// <summary>Gets or sets the sale's unique identifier.</summary>
    public Guid Id { get; set; }

    /// <summary>Gets or sets the sale number.</summary>
    public string SaleNumber { get; set; } = string.Empty;

    /// <summary>Gets or sets the UTC date the sale was made.</summary>
    public DateTime SaleDate { get; set; }

    /// <summary>Gets or sets the external customer identifier.</summary>
    public Guid CustomerId { get; set; }

    /// <summary>Gets or sets the denormalized customer name.</summary>
    public string CustomerName { get; set; } = string.Empty;

    /// <summary>Gets or sets the external branch identifier.</summary>
    public Guid BranchId { get; set; }

    /// <summary>Gets or sets the denormalized branch name.</summary>
    public string BranchName { get; set; } = string.Empty;

    /// <summary>Gets or sets the computed total sale amount.</summary>
    public decimal TotalAmount { get; set; }

    /// <summary>Gets or sets a value indicating whether the entire sale has been cancelled.</summary>
    public bool IsCancelled { get; set; }

    /// <summary>Gets or sets the UTC creation timestamp.</summary>
    public DateTime CreatedAt { get; set; }

    /// <summary>Gets or sets the UTC last-updated timestamp.</summary>
    public DateTime? UpdatedAt { get; set; }

    /// <summary>Gets or sets the collection of line items for this sale.</summary>
    public List<GetSaleItemResponse> Items { get; set; } = new();
}
