using FluentValidation;

namespace Ambev.DeveloperEvaluation.Application.Sales.GetSale;

/// <summary>
/// Validates a <see cref="GetSaleCommand"/> before processing by the handler.
/// </summary>
public class GetSaleValidator : AbstractValidator<GetSaleCommand>
{
    /// <summary>
    /// Initializes a new instance of <see cref="GetSaleValidator"/> with all validation rules.
    /// </summary>
    public GetSaleValidator()
    {
        RuleFor(c => c.Id)
            .NotEmpty()
            .WithMessage("Sale ID is required.");
    }
}
