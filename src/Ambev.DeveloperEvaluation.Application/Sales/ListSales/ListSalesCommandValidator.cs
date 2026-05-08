using FluentValidation;

namespace Ambev.DeveloperEvaluation.Application.Sales.ListSales;

/// <summary>
/// Validates a <see cref="ListSalesCommand"/> before processing by the handler.
/// </summary>
public class ListSalesCommandValidator : AbstractValidator<ListSalesCommand>
{
    /// <summary>
    /// Initializes a new instance of <see cref="ListSalesCommandValidator"/> with all validation rules.
    /// </summary>
    public ListSalesCommandValidator()
    {
        RuleFor(c => c.Page)
            .GreaterThan(0)
            .WithMessage("Page number must be greater than zero.");

        RuleFor(c => c.PageSize)
            .GreaterThan(0).WithMessage("Page size must be greater than zero.")
            .LessThanOrEqualTo(100).WithMessage("Page size cannot exceed 100.");
    }
}
