namespace Ambev.DeveloperEvaluation.Application.Sales.UpdateSale;

/// <summary>
/// Result returned by <see cref="UpdateSaleHandler"/> after a successful sale update.
/// </summary>
public class UpdateSaleResult
{
    /// <summary>Gets or sets the unique identifier of the updated sale.</summary>
    public Guid Id { get; set; }

    /// <summary>Gets or sets the sale number.</summary>
    public string SaleNumber { get; set; } = string.Empty;

    /// <summary>Gets or sets the recomputed total amount for the sale.</summary>
    public decimal TotalAmount { get; set; }
}
