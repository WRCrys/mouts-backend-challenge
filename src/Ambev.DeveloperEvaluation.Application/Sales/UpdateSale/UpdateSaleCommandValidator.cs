using FluentValidation;

namespace Ambev.DeveloperEvaluation.Application.Sales.UpdateSale;

/// <summary>
/// Validates an <see cref="UpdateSaleCommand"/> before processing by the handler.
/// </summary>
public class UpdateSaleCommandValidator : AbstractValidator<UpdateSaleCommand>
{
    /// <summary>
    /// Initializes a new instance of <see cref="UpdateSaleCommandValidator"/> with all validation rules.
    /// </summary>
    public UpdateSaleCommandValidator()
    {
        RuleFor(c => c.Id)
            .NotEmpty().WithMessage("Sale ID is required.");

        RuleFor(c => c.SaleNumber)
            .NotEmpty().WithMessage("Sale number is required.")
            .MaximumLength(50).WithMessage("Sale number cannot exceed 50 characters.");

        RuleFor(c => c.SaleDate)
            .NotEmpty().WithMessage("Sale date is required.");

        RuleFor(c => c.CustomerId)
            .NotEmpty().WithMessage("Customer ID is required.");

        RuleFor(c => c.CustomerName)
            .NotEmpty().WithMessage("Customer name is required.")
            .MaximumLength(100).WithMessage("Customer name cannot exceed 100 characters.");

        RuleFor(c => c.BranchId)
            .NotEmpty().WithMessage("Branch ID is required.");

        RuleFor(c => c.BranchName)
            .NotEmpty().WithMessage("Branch name is required.")
            .MaximumLength(100).WithMessage("Branch name cannot exceed 100 characters.");

        RuleFor(c => c.Items)
            .NotEmpty().WithMessage("A sale must have at least one item.");

        RuleForEach(c => c.Items)
            .SetValidator(new UpdateSaleItemCommandValidator());
    }
}

/// <summary>
/// Validates individual <see cref="UpdateSaleItemCommand"/> entries within an update command.
/// </summary>
public class UpdateSaleItemCommandValidator : AbstractValidator<UpdateSaleItemCommand>
{
    /// <summary>
    /// Initializes a new instance of <see cref="UpdateSaleItemCommandValidator"/> with all validation rules.
    /// </summary>
    public UpdateSaleItemCommandValidator()
    {
        RuleFor(i => i.ProductId)
            .NotEmpty().WithMessage("Product ID is required.");

        RuleFor(i => i.ProductName)
            .NotEmpty().WithMessage("Product name is required.")
            .MaximumLength(100).WithMessage("Product name cannot exceed 100 characters.");

        RuleFor(i => i.Quantity)
            .GreaterThan(0).WithMessage("Quantity must be greater than zero.")
            .LessThanOrEqualTo(20).WithMessage("Cannot sell more than 20 identical items.");

        RuleFor(i => i.UnitPrice)
            .GreaterThanOrEqualTo(0).WithMessage("Unit price must be zero or greater.");
    }
}
