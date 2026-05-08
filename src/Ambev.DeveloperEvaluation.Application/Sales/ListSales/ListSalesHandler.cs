using AutoMapper;
using FluentValidation;
using MediatR;
using Ambev.DeveloperEvaluation.Domain.Repositories;

namespace Ambev.DeveloperEvaluation.Application.Sales.ListSales;

/// <summary>
/// Handler for processing <see cref="ListSalesCommand"/> requests.
/// Returns a paginated list of sales ordered by sale date descending.
/// </summary>
public class ListSalesHandler : IRequestHandler<ListSalesCommand, ListSalesResult>
{
    private readonly ISaleRepository _saleRepository;
    private readonly IMapper _mapper;

    /// <summary>
    /// Initializes a new instance of <see cref="ListSalesHandler"/>.
    /// </summary>
    /// <param name="saleRepository">The sale repository.</param>
    /// <param name="mapper">The AutoMapper instance.</param>
    public ListSalesHandler(ISaleRepository saleRepository, IMapper mapper)
    {
        _saleRepository = saleRepository;
        _mapper = mapper;
    }

    /// <summary>
    /// Handles the <see cref="ListSalesCommand"/> request.
    /// </summary>
    /// <param name="command">The list sales command with pagination parameters.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>A <see cref="ListSalesResult"/> with the paginated sales data.</returns>
    /// <exception cref="ValidationException">Thrown when command validation fails.</exception>
    public async Task<ListSalesResult> Handle(ListSalesCommand command, CancellationToken cancellationToken)
    {
        var validator = new ListSalesCommandValidator();
        var validationResult = await validator.ValidateAsync(command, cancellationToken);

        if (!validationResult.IsValid)
            throw new ValidationException(validationResult.Errors);

        var (sales, totalCount) = await _saleRepository.GetPagedAsync(command.Page, command.PageSize, cancellationToken);

        return new ListSalesResult
        {
            Sales = _mapper.Map<IEnumerable<SaleListItemResult>>(sales),
            TotalCount = totalCount,
            CurrentPage = command.Page,
            PageSize = command.PageSize
        };
    }
}
