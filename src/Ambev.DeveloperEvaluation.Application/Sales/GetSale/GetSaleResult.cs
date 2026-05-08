namespace Ambev.DeveloperEvaluation.Application.Sales.GetSale;

/// <summary>
/// Result returned by <see cref="GetSaleHandler"/> with the full sale details.
/// </summary>
public class GetSaleResult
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

    /// <summary>Gets or sets a value indicating whether the sale is cancelled.</summary>
    public bool IsCancelled { get; set; }

    /// <summary>Gets or sets the UTC creation timestamp.</summary>
    public DateTime CreatedAt { get; set; }

    /// <summary>Gets or sets the UTC last-updated timestamp.</summary>
    public DateTime? UpdatedAt { get; set; }

    /// <summary>Gets or sets the collection of line items.</summary>
    public List<GetSaleItemResult> Items { get; set; } = new();
}

/// <summary>
/// Represents a single line-item result within a <see cref="GetSaleResult"/>.
/// </summary>
public class GetSaleItemResult
{
    /// <summary>Gets or sets the item's unique identifier.</summary>
    public Guid Id { get; set; }

    /// <summary>Gets or sets the external product identifier.</summary>
    public Guid ProductId { get; set; }

    /// <summary>Gets or sets the denormalized product name.</summary>
    public string ProductName { get; set; } = string.Empty;

    /// <summary>Gets or sets the quantity.</summary>
    public int Quantity { get; set; }

    /// <summary>Gets or sets the unit price.</summary>
    public decimal UnitPrice { get; set; }

    /// <summary>Gets or sets the discount rate (0.00–0.20).</summary>
    public decimal Discount { get; set; }

    /// <summary>Gets or sets the computed total amount for this item.</summary>
    public decimal TotalAmount { get; set; }

    /// <summary>Gets or sets a value indicating whether this item is cancelled.</summary>
    public bool IsCancelled { get; set; }
}
