namespace Ambev.DeveloperEvaluation.WebApi.Features.Sales.GetSale;

/// <summary>
/// API response model for a single line item within a <see cref="GetSaleResponse"/>.
/// </summary>
public class GetSaleItemResponse
{
    /// <summary>Gets or sets the item's unique identifier.</summary>
    public Guid Id { get; set; }

    /// <summary>Gets or sets the external product identifier.</summary>
    public Guid ProductId { get; set; }

    /// <summary>Gets or sets the denormalized product name.</summary>
    public string ProductName { get; set; } = string.Empty;

    /// <summary>Gets or sets the quantity of this product in the sale.</summary>
    public int Quantity { get; set; }

    /// <summary>Gets or sets the unit price at the time of the sale.</summary>
    public decimal UnitPrice { get; set; }

    /// <summary>Gets or sets the discount rate applied (0.00–0.20).</summary>
    public decimal Discount { get; set; }

    /// <summary>Gets or sets the computed total amount for this item after discount.</summary>
    public decimal TotalAmount { get; set; }

    /// <summary>Gets or sets a value indicating whether this item has been cancelled.</summary>
    public bool IsCancelled { get; set; }
}
