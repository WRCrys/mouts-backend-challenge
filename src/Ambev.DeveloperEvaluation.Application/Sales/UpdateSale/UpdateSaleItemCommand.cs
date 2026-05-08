namespace Ambev.DeveloperEvaluation.Application.Sales.UpdateSale;

/// <summary>
/// Represents a single product line item within an <see cref="UpdateSaleCommand"/>.
/// </summary>
public class UpdateSaleItemCommand
{
    /// <summary>Gets or sets the external product identifier.</summary>
    public Guid ProductId { get; set; }

    /// <summary>Gets or sets the product name to be denormalized onto the sale item.</summary>
    public string ProductName { get; set; } = string.Empty;

    /// <summary>Gets or sets the quantity of this product. Must be between 1 and 20.</summary>
    public int Quantity { get; set; }

    /// <summary>Gets or sets the unit price of the product.</summary>
    public decimal UnitPrice { get; set; }
}
