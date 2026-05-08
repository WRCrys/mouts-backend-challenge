using Ambev.DeveloperEvaluation.Domain.Entities;
using FluentAssertions;
using Xunit;

namespace Ambev.DeveloperEvaluation.Unit.Domain.Entities;

/// <summary>
/// Unit tests for the <see cref="Sale"/> and <see cref="SaleItem"/> domain entities.
/// Tests cover discount tiers, cancellation, total calculation, and validation.
/// </summary>
public class SaleTests
{
    // ── Discount tier tests ──────────────────────────────────────────────────

    [Theory(DisplayName = "Quantity < 4 should apply 0% discount")]
    [InlineData(1)]
    [InlineData(2)]
    [InlineData(3)]
    public void Given_QuantityBelow4_When_CalculateDiscount_Then_NoDiscount(int quantity)
    {
        var item = new SaleItem { Quantity = quantity, UnitPrice = 100m };
        item.CalculateDiscount();
        item.Discount.Should().Be(0m);
        item.TotalAmount.Should().Be(quantity * 100m);
    }

    [Theory(DisplayName = "Quantity 4-9 should apply 10% discount")]
    [InlineData(4)]
    [InlineData(6)]
    [InlineData(9)]
    public void Given_Quantity4To9_When_CalculateDiscount_Then_10PercentDiscount(int quantity)
    {
        var item = new SaleItem { Quantity = quantity, UnitPrice = 100m };
        item.CalculateDiscount();
        item.Discount.Should().Be(0.10m);
        item.TotalAmount.Should().Be(quantity * 100m * 0.90m);
    }

    [Theory(DisplayName = "Quantity 10-20 should apply 20% discount")]
    [InlineData(10)]
    [InlineData(15)]
    [InlineData(20)]
    public void Given_Quantity10To20_When_CalculateDiscount_Then_20PercentDiscount(int quantity)
    {
        var item = new SaleItem { Quantity = quantity, UnitPrice = 100m };
        item.CalculateDiscount();
        item.Discount.Should().Be(0.20m);
        item.TotalAmount.Should().Be(quantity * 100m * 0.80m);
    }

    [Theory(DisplayName = "Quantity > 20 should throw DomainException")]
    [InlineData(21)]
    [InlineData(50)]
    public void Given_QuantityAbove20_When_CalculateDiscount_Then_ThrowsDomainException(int quantity)
    {
        var item = new SaleItem { Quantity = quantity, UnitPrice = 100m };
        var act = () => item.CalculateDiscount();
        act.Should().Throw<DomainException>();
    }

    // ── Sale.Cancel() tests ──────────────────────────────────────────────────

    [Fact(DisplayName = "Cancelling a sale should set IsCancelled to true")]
    public void Given_ActiveSale_When_Cancel_Then_IsCancelledIsTrue()
    {
        var sale = BuildSaleWithItems(quantity: 2);
        sale.Cancel();
        sale.IsCancelled.Should().BeTrue();
        sale.UpdatedAt.Should().NotBeNull();
    }

    // ── Sale.CancelItem() tests ──────────────────────────────────────────────

    [Fact(DisplayName = "Cancelling an item should exclude it from total amount")]
    public void Given_SaleWithItems_When_CancelItem_Then_TotalUpdated()
    {
        var item1 = new SaleItem { Id = Guid.NewGuid(), Quantity = 2, UnitPrice = 100m };
        var item2 = new SaleItem { Id = Guid.NewGuid(), Quantity = 2, UnitPrice = 50m };
        item1.CalculateDiscount();
        item2.CalculateDiscount();

        var sale = new Sale { Items = new List<SaleItem> { item1, item2 } };
        sale.CalculateTotalAmount();
        var originalTotal = sale.TotalAmount;

        sale.CancelItem(item1.Id);

        sale.TotalAmount.Should().Be(item2.TotalAmount);
        sale.TotalAmount.Should().BeLessThan(originalTotal);
        item1.IsCancelled.Should().BeTrue();
    }

    [Fact(DisplayName = "Cancelling a non-existent item should throw KeyNotFoundException")]
    public void Given_Sale_When_CancelNonExistentItem_Then_ThrowsKeyNotFoundException()
    {
        var sale = BuildSaleWithItems(quantity: 1);
        var act = () => sale.CancelItem(Guid.NewGuid());
        act.Should().Throw<KeyNotFoundException>();
    }

    // ── Sale.CalculateTotalAmount() tests ───────────────────────────────────

    [Fact(DisplayName = "Total amount should only include non-cancelled items")]
    public void Given_SaleWithCancelledItems_When_CalculateTotal_Then_ExcludesCancelled()
    {
        var activeItem = new SaleItem { Id = Guid.NewGuid(), Quantity = 2, UnitPrice = 100m };
        var cancelledItem = new SaleItem { Id = Guid.NewGuid(), Quantity = 3, UnitPrice = 200m, IsCancelled = true };
        activeItem.CalculateDiscount();

        var sale = new Sale { Items = new List<SaleItem> { activeItem, cancelledItem } };
        sale.CalculateTotalAmount();

        sale.TotalAmount.Should().Be(activeItem.TotalAmount);
    }

    // ── Validation tests ─────────────────────────────────────────────────────

    [Fact(DisplayName = "Valid sale should pass validation")]
    public void Given_ValidSale_When_Validated_Then_ShouldReturnValid()
    {
        var sale = BuildSaleWithItems(quantity: 2);
        var result = sale.Validate();
        result.IsValid.Should().BeTrue();
    }

    [Fact(DisplayName = "Sale without items should fail validation")]
    public void Given_SaleWithoutItems_When_Validated_Then_ShouldReturnInvalid()
    {
        var sale = new Sale
        {
            SaleNumber = "SALE-001",
            SaleDate = DateTime.UtcNow,
            CustomerId = Guid.NewGuid(),
            CustomerName = "Test Corp",
            BranchId = Guid.NewGuid(),
            BranchName = "Branch A",
            Items = new List<SaleItem>()
        };

        var result = sale.Validate();
        result.IsValid.Should().BeFalse();
    }

    // ── Helpers ─────────────────────────────────────────────────────────────

    private static Sale BuildSaleWithItems(int quantity)
    {
        var item = new SaleItem
        {
            Id = Guid.NewGuid(),
            ProductId = Guid.NewGuid(),
            ProductName = "Test Product",
            Quantity = quantity,
            UnitPrice = 100m
        };
        item.CalculateDiscount();

        var sale = new Sale
        {
            SaleNumber = "SALE-001",
            SaleDate = DateTime.UtcNow,
            CustomerId = Guid.NewGuid(),
            CustomerName = "Test Corp",
            BranchId = Guid.NewGuid(),
            BranchName = "Branch A",
            Items = new List<SaleItem> { item }
        };
        sale.CalculateTotalAmount();
        return sale;
    }
}
