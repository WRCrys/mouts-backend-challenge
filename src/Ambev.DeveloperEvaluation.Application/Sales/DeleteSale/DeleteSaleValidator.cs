using FluentValidation;

namespace Ambev.DeveloperEvaluation.Application.Sales.DeleteSale;

/// <summary>
/// Validates a <see cref="DeleteSaleCommand"/> before processing by the handler.
/// </summary>
public class DeleteSaleValidator : AbstractValidator<DeleteSaleCommand>
{
    /// <summary>
    /// Initializes a new instance of <see cref="DeleteSaleValidator"/> with all validation rules.
    /// </summary>
    public DeleteSaleValidator()
    {
        RuleFor(c => c.Id)
            .NotEmpty()
            .WithMessage("Sale ID is required.");
    }
}
