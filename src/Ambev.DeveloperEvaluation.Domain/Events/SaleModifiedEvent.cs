using Ambev.DeveloperEvaluation.Domain.Entities;

namespace Ambev.DeveloperEvaluation.Domain.Events;

/// <summary>
/// Domain event raised when an existing sale is modified.
/// Used for structured logging and future message broker integration.
/// </summary>
public class SaleModifiedEvent
{
    /// <summary>
    /// Gets the sale after modification.
    /// </summary>
    public Sale Sale { get; }

    /// <summary>
    /// Initializes a new instance of <see cref="SaleModifiedEvent"/>.
    /// </summary>
    /// <param name="sale">The modified sale.</param>
    public SaleModifiedEvent(Sale sale)
    {
        Sale = sale;
    }
}
