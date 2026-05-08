using AutoMapper;
using FluentValidation;
using MediatR;
using Microsoft.Extensions.Logging;
using Ambev.DeveloperEvaluation.Domain.Entities;
using Ambev.DeveloperEvaluation.Domain.Events;
using Ambev.DeveloperEvaluation.Domain.Repositories;

namespace Ambev.DeveloperEvaluation.Application.Sales.UpdateSale;

/// <summary>
/// Handler for processing <see cref="UpdateSaleCommand"/> requests.
/// Validates input, loads the existing sale, replaces its items, recalculates discounts and totals,
/// persists the changes, and emits a structured <see cref="SaleModifiedEvent"/> log entry.
/// </summary>
public class UpdateSaleHandler : IRequestHandler<UpdateSaleCommand, UpdateSaleResult>
{
    private readonly ISaleRepository _saleRepository;
    private readonly IMapper _mapper;
    private readonly ILogger<UpdateSaleHandler> _logger;

    /// <summary>
    /// Initializes a new instance of <see cref="UpdateSaleHandler"/>.
    /// </summary>
    /// <param name="saleRepository">The sale repository.</param>
    /// <param name="mapper">The AutoMapper instance.</param>
    /// <param name="logger">The logger instance.</param>
    public UpdateSaleHandler(ISaleRepository saleRepository, IMapper mapper, ILogger<UpdateSaleHandler> logger)
    {
        _saleRepository = saleRepository;
        _mapper = mapper;
        _logger = logger;
    }

    /// <summary>
    /// Handles the <see cref="UpdateSaleCommand"/> request.
    /// </summary>
    /// <param name="command">The update sale command.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>An <see cref="UpdateSaleResult"/> with the updated sale's ID and total amount.</returns>
    /// <exception cref="ValidationException">Thrown when command validation fails.</exception>
    /// <exception cref="KeyNotFoundException">Thrown when no sale with the given ID exists.</exception>
    /// <exception cref="InvalidOperationException">Thrown when attempting to modify a cancelled sale.</exception>
    public async Task<UpdateSaleResult> Handle(UpdateSaleCommand command, CancellationToken cancellationToken)
    {
        var validator = new UpdateSaleCommandValidator();
        var validationResult = await validator.ValidateAsync(command, cancellationToken);

        if (!validationResult.IsValid)
            throw new ValidationException(validationResult.Errors);

        var existing = await _saleRepository.GetByIdAsync(command.Id, cancellationToken);
        if (existing == null)
            throw new KeyNotFoundException($"Sale with ID {command.Id} was not found.");

        if (existing.IsCancelled)
            throw new InvalidOperationException("Cannot modify a cancelled sale.");

        _mapper.Map(command, existing);

        var newItems = _mapper.Map<List<SaleItem>>(command.Items);
        foreach (var item in newItems)
            item.CalculateDiscount();

        existing.Items = newItems;
        existing.CalculateTotalAmount();
        existing.UpdatedAt = DateTime.UtcNow;

        var updated = await _saleRepository.UpdateAsync(existing, cancellationToken);

        _logger.LogInformation("SaleModified: {@SaleModifiedEvent}", new SaleModifiedEvent(updated));

        return _mapper.Map<UpdateSaleResult>(updated);
    }
}
