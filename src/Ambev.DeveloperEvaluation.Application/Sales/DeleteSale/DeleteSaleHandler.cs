using FluentValidation;
using MediatR;
using Microsoft.Extensions.Logging;
using Ambev.DeveloperEvaluation.Domain.Events;
using Ambev.DeveloperEvaluation.Domain.Repositories;

namespace Ambev.DeveloperEvaluation.Application.Sales.DeleteSale;

/// <summary>
/// Handler for processing <see cref="DeleteSaleCommand"/> requests.
/// Performs a logical cancellation of the sale (sets <c>IsCancelled = true</c>)
/// and emits a structured <see cref="SaleCancelledEvent"/> log entry.
/// </summary>
public class DeleteSaleHandler : IRequestHandler<DeleteSaleCommand, DeleteSaleResponse>
{
    private readonly ISaleRepository _saleRepository;
    private readonly ILogger<DeleteSaleHandler> _logger;

    /// <summary>
    /// Initializes a new instance of <see cref="DeleteSaleHandler"/>.
    /// </summary>
    /// <param name="saleRepository">The sale repository.</param>
    /// <param name="logger">The logger instance.</param>
    public DeleteSaleHandler(ISaleRepository saleRepository, ILogger<DeleteSaleHandler> logger)
    {
        _saleRepository = saleRepository;
        _logger = logger;
    }

    /// <summary>
    /// Handles the <see cref="DeleteSaleCommand"/> request.
    /// </summary>
    /// <param name="command">The delete (cancel) sale command.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>A <see cref="DeleteSaleResponse"/> indicating success.</returns>
    /// <exception cref="ValidationException">Thrown when command validation fails.</exception>
    /// <exception cref="KeyNotFoundException">Thrown when no sale with the given ID exists.</exception>
    public async Task<DeleteSaleResponse> Handle(DeleteSaleCommand command, CancellationToken cancellationToken)
    {
        var validator = new DeleteSaleValidator();
        var validationResult = await validator.ValidateAsync(command, cancellationToken);

        if (!validationResult.IsValid)
            throw new ValidationException(validationResult.Errors);

        var sale = await _saleRepository.GetByIdAsync(command.Id, cancellationToken);
        if (sale == null)
            throw new KeyNotFoundException($"Sale with ID {command.Id} was not found.");

        sale.Cancel();
        await _saleRepository.UpdateAsync(sale, cancellationToken);

        _logger.LogInformation("SaleCancelled: {@SaleCancelledEvent}", new SaleCancelledEvent(sale));

        return new DeleteSaleResponse { Success = true };
    }
}
