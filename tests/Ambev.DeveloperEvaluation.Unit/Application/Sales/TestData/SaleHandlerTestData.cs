using Ambev.DeveloperEvaluation.Application.Sales.CreateSale;
using Ambev.DeveloperEvaluation.Application.Sales.UpdateSale;
using Ambev.DeveloperEvaluation.Domain.Entities;
using Bogus;

namespace Ambev.DeveloperEvaluation.Unit.Application.Sales.TestData;

/// <summary>
/// Provides methods for generating test data for Sale handler tests using the Bogus library.
/// </summary>
public static class SaleHandlerTestData
{
    private static readonly Faker<CreateSaleItemCommand> itemCommandFaker = new Faker<CreateSaleItemCommand>()
        .RuleFor(i => i.ProductId, f => f.Random.Guid())
        .RuleFor(i => i.ProductName, f => f.Commerce.ProductName())
        .RuleFor(i => i.Quantity, f => f.Random.Int(1, 3))
        .RuleFor(i => i.UnitPrice, f => f.Random.Decimal(10, 500));

    private static readonly Faker<CreateSaleCommand> createCommandFaker = new Faker<CreateSaleCommand>()
        .RuleFor(c => c.SaleNumber, f => $"SALE-{f.Random.Number(1000, 9999)}")
        .RuleFor(c => c.SaleDate, f => f.Date.Recent())
        .RuleFor(c => c.CustomerId, f => f.Random.Guid())
        .RuleFor(c => c.CustomerName, f => f.Company.CompanyName())
        .RuleFor(c => c.BranchId, f => f.Random.Guid())
        .RuleFor(c => c.BranchName, f => f.Address.City())
        .RuleFor(c => c.Items, f => itemCommandFaker.Generate(2));

    private static readonly Faker<UpdateSaleItemCommand> updateItemCommandFaker = new Faker<UpdateSaleItemCommand>()
        .RuleFor(i => i.ProductId, f => f.Random.Guid())
        .RuleFor(i => i.ProductName, f => f.Commerce.ProductName())
        .RuleFor(i => i.Quantity, f => f.Random.Int(1, 3))
        .RuleFor(i => i.UnitPrice, f => f.Random.Decimal(10, 500));

    private static readonly Faker<UpdateSaleCommand> updateCommandFaker = new Faker<UpdateSaleCommand>()
        .RuleFor(c => c.Id, f => f.Random.Guid())
        .RuleFor(c => c.SaleNumber, f => $"SALE-{f.Random.Number(1000, 9999)}")
        .RuleFor(c => c.SaleDate, f => f.Date.Recent())
        .RuleFor(c => c.CustomerId, f => f.Random.Guid())
        .RuleFor(c => c.CustomerName, f => f.Company.CompanyName())
        .RuleFor(c => c.BranchId, f => f.Random.Guid())
        .RuleFor(c => c.BranchName, f => f.Address.City())
        .RuleFor(c => c.Items, f => updateItemCommandFaker.Generate(2));

    /// <summary>Generates a valid <see cref="CreateSaleCommand"/> with randomized data.</summary>
    public static CreateSaleCommand GenerateValidCreateCommand() => createCommandFaker.Generate();

    /// <summary>Generates a valid <see cref="UpdateSaleCommand"/> with randomized data.</summary>
    public static UpdateSaleCommand GenerateValidUpdateCommand() => updateCommandFaker.Generate();

    /// <summary>
    /// Builds a <see cref="Sale"/> entity that matches the given create command,
    /// with discount and total already calculated.
    /// </summary>
    public static Sale BuildSaleFromCommand(CreateSaleCommand command)
    {
        var sale = new Sale
        {
            Id = Guid.NewGuid(),
            SaleNumber = command.SaleNumber,
            SaleDate = command.SaleDate,
            CustomerId = command.CustomerId,
            CustomerName = command.CustomerName,
            BranchId = command.BranchId,
            BranchName = command.BranchName,
            Items = command.Items.Select(i => new SaleItem
            {
                Id = Guid.NewGuid(),
                ProductId = i.ProductId,
                ProductName = i.ProductName,
                Quantity = i.Quantity,
                UnitPrice = i.UnitPrice
            }).ToList()
        };

        foreach (var item in sale.Items)
            item.CalculateDiscount();
        sale.CalculateTotalAmount();
        return sale;
    }

    /// <summary>Builds a minimal <see cref="Sale"/> entity with a known ID for lookup tests.</summary>
    public static Sale BuildSale(Guid? id = null)
    {
        var faker = new Faker();
        var sale = new Sale
        {
            Id = id ?? Guid.NewGuid(),
            SaleNumber = $"SALE-{faker.Random.Number(1000, 9999)}",
            SaleDate = faker.Date.Recent(),
            CustomerId = faker.Random.Guid(),
            CustomerName = faker.Company.CompanyName(),
            BranchId = faker.Random.Guid(),
            BranchName = faker.Address.City(),
            Items = new List<SaleItem>
            {
                new()
                {
                    Id = Guid.NewGuid(),
                    ProductId = faker.Random.Guid(),
                    ProductName = faker.Commerce.ProductName(),
                    Quantity = 2,
                    UnitPrice = 100m,
                    Discount = 0m,
                    TotalAmount = 200m
                }
            }
        };
        sale.CalculateTotalAmount();
        return sale;
    }
}
