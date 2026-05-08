using Ambev.DeveloperEvaluation.Domain.Entities;

namespace Ambev.DeveloperEvaluation.Domain.Events;

/// <summary>
/// Domain event raised when an individual sale item is cancelled within a sale.
/// Used for structured logging and future message broker integration.
/// </summary>
public class ItemCancelledEvent
{
    /// <summary>
    /// Gets the sale that contains the cancelled item.
    /// </summary>
    public Sale Sale { get; }

    /// <summary>
    /// Gets the identifier of the item that was cancelled.
    /// </summary>
    public Guid CancelledItemId { get; }

    /// <summary>
    /// Initializes a new instance of <see cref="ItemCancelledEvent"/>.
    /// </summary>
    /// <param name="sale">The sale containing the cancelled item.</param>
    /// <param name="cancelledItemId">The identifier of the cancelled item.</param>
    public ItemCancelledEvent(Sale sale, Guid cancelledItemId)
    {
        Sale = sale;
        CancelledItemId = cancelledItemId;
    }
}
