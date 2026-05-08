using MediatR;

namespace Ambev.DeveloperEvaluation.Application.Sales.GetSale;

/// <summary>
/// Query command to retrieve a single sale by its unique identifier.
/// </summary>
public record GetSaleCommand : IRequest<GetSaleResult>
{
    /// <summary>
    /// Gets the unique identifier of the sale to retrieve.
    /// </summary>
    public Guid Id { get; }

    /// <summary>
    /// Initializes a new instance of <see cref="GetSaleCommand"/>.
    /// </summary>
    /// <param name="id">The sale identifier.</param>
    public GetSaleCommand(Guid id)
    {
        Id = id;
    }
}
