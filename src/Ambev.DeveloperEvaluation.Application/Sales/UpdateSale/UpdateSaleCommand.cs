using MediatR;

namespace Ambev.DeveloperEvaluation.Application.Sales.UpdateSale;

/// <summary>
/// Command to update an existing sale record.
/// Replaces the sale's items and recalculates totals and discounts.
/// </summary>
public class UpdateSaleCommand : IRequest<UpdateSaleResult>
{
    /// <summary>Gets or sets the unique identifier of the sale to update.</summary>
    public Guid Id { get; set; }

    /// <summary>Gets or sets the sale number.</summary>
    public string SaleNumber { get; set; } = string.Empty;

    /// <summary>Gets or sets the UTC date and time when the sale occurred.</summary>
    public DateTime SaleDate { get; set; }

    /// <summary>Gets or sets the external customer identifier.</summary>
    public Guid CustomerId { get; set; }

    /// <summary>Gets or sets the denormalized customer name.</summary>
    public string CustomerName { get; set; } = string.Empty;

    /// <summary>Gets or sets the external branch identifier.</summary>
    public Guid BranchId { get; set; }

    /// <summary>Gets or sets the denormalized branch name.</summary>
    public string BranchName { get; set; } = string.Empty;

    /// <summary>Gets or sets the replacement set of line items for this sale.</summary>
    public List<UpdateSaleItemCommand> Items { get; set; } = new();
}
