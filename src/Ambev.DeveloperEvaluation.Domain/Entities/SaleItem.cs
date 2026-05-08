using Ambev.DeveloperEvaluation.Common.Validation;
using Ambev.DeveloperEvaluation.Domain.Common;
using Ambev.DeveloperEvaluation.Domain.Validation;

namespace Ambev.DeveloperEvaluation.Domain.Entities;

/// <summary>
/// Represents an individual line item within a sale.
/// Contains product information, quantity, pricing, and discount logic.
/// Business rules for quantity-based discounts are enforced here.
/// </summary>
public class SaleItem : BaseEntity
{
    /// <summary>
    /// Gets or sets the identifier of the parent sale.
    /// </summary>
    public Guid SaleId { get; set; }

    /// <summary>
    /// Gets or sets the external product identifier (External Identity pattern).
    /// </summary>
    public Guid ProductId { get; set; }

    /// <summary>
    /// Gets or sets the denormalized product name at the time of the sale.
    /// </summary>
    public string ProductName { get; set; } = string.Empty;

    /// <summary>
    /// Gets or sets the quantity of this product in the sale.
    /// Must be between 1 and 20 (inclusive).
    /// </summary>
    public int Quantity { get; set; }

    /// <summary>
    /// Gets or sets the unit price of the product at the time of the sale.
    /// </summary>
    public decimal UnitPrice { get; set; }

    /// <summary>
    /// Gets or sets the discount rate applied to this item.
    /// Computed automatically by <see cref="CalculateDiscount"/>.
    /// </summary>
    public decimal Discount { get; set; }

    /// <summary>
    /// Gets or sets the total amount for this line item after discount.
    /// Computed automatically by <see cref="CalculateDiscount"/>.
    /// </summary>
    public decimal TotalAmount { get; set; }

    /// <summary>
    /// Gets or sets a value indicating whether this item has been cancelled.
    /// </summary>
    public bool IsCancelled { get; set; }

    /// <summary>
    /// Calculates the discount and total amount for this item based on quantity tiers.
    /// Discount tiers: qty &lt; 4 → 0%, qty 4-9 → 10%, qty 10-20 → 20%.
    /// Quantities above 20 are not allowed and raise a <see cref="DomainException"/>.
    /// </summary>
    /// <exception cref="DomainException">Thrown when quantity exceeds 20.</exception>
    public void CalculateDiscount()
    {
        if (Quantity > 20)
            throw new DomainException("Cannot sell more than 20 identical items.");

        Discount = Quantity switch
        {
            >= 10 => 0.20m,
            >= 4  => 0.10m,
            _     => 0.00m
        };

        TotalAmount = Quantity * UnitPrice * (1 - Discount);
    }

    /// <summary>
    /// Cancels this sale item, excluding it from the parent sale total.
    /// </summary>
    public void Cancel()
    {
        IsCancelled = true;
    }

    /// <summary>
    /// Performs validation of the sale item using the <see cref="SaleItemValidator"/> rules.
    /// </summary>
    /// <returns>
    /// A <see cref="ValidationResultDetail"/> containing:
    /// <list type="bullet">
    /// <item>IsValid: Whether all validation rules passed.</item>
    /// <item>Errors: Collection of validation errors if any rules failed.</item>
    /// </list>
    /// </returns>
    public ValidationResultDetail Validate()
    {
        var validator = new SaleItemValidator();
        var result = validator.Validate(this);
        return new ValidationResultDetail
        {
            IsValid = result.IsValid,
            Errors = result.Errors.Select(o => (ValidationErrorDetail)o)
        };
    }
}
