using MediatR;

namespace Ambev.DeveloperEvaluation.Application.Sales.DeleteSale;

/// <summary>
/// Command to logically cancel a sale (soft delete).
/// The sale record is preserved in the database with <c>IsCancelled = true</c>.
/// </summary>
public record DeleteSaleCommand : IRequest<DeleteSaleResponse>
{
    /// <summary>
    /// Gets the unique identifier of the sale to cancel.
    /// </summary>
    public Guid Id { get; }

    /// <summary>
    /// Initializes a new instance of <see cref="DeleteSaleCommand"/>.
    /// </summary>
    /// <param name="id">The sale identifier.</param>
    public DeleteSaleCommand(Guid id)
    {
        Id = id;
    }
}
