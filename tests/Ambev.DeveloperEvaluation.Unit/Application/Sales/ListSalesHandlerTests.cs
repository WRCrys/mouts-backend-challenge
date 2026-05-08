using Ambev.DeveloperEvaluation.Application.Sales.ListSales;
using Ambev.DeveloperEvaluation.Domain.Entities;
using Ambev.DeveloperEvaluation.Domain.Repositories;
using Ambev.DeveloperEvaluation.Unit.Application.Sales.TestData;
using AutoMapper;
using FluentAssertions;
using NSubstitute;
using Xunit;

namespace Ambev.DeveloperEvaluation.Unit.Application.Sales;

/// <summary>
/// Unit tests for the <see cref="ListSalesHandler"/> class.
/// </summary>
public class ListSalesHandlerTests
{
    private readonly ISaleRepository _saleRepository;
    private readonly IMapper _mapper;
    private readonly ListSalesHandler _handler;

    /// <summary>
    /// Sets up mocked dependencies and creates the handler under test.
    /// </summary>
    public ListSalesHandlerTests()
    {
        _saleRepository = Substitute.For<ISaleRepository>();
        _mapper = Substitute.For<IMapper>();
        _handler = new ListSalesHandler(_saleRepository, _mapper);
    }

    /// <summary>
    /// Tests that a valid paged query returns the correct pagination metadata.
    /// </summary>
    [Fact(DisplayName = "Given valid page parameters When listing sales Then returns paginated result")]
    public async Task Handle_ValidCommand_ReturnsPaginatedResult()
    {
        // Given
        var sales = new List<Sale>
        {
            SaleHandlerTestData.BuildSale(),
            SaleHandlerTestData.BuildSale()
        };
        var totalCount = 10;

        _saleRepository.GetPagedAsync(1, 5, Arg.Any<CancellationToken>())
            .Returns((sales.AsEnumerable(), totalCount));

        _mapper.Map<IEnumerable<SaleListItemResult>>(sales)
            .Returns(sales.Select(s => new SaleListItemResult { Id = s.Id, SaleNumber = s.SaleNumber }));

        var command = new ListSalesCommand { Page = 1, PageSize = 5 };

        // When
        var result = await _handler.Handle(command, CancellationToken.None);

        // Then
        result.Should().NotBeNull();
        result.TotalCount.Should().Be(totalCount);
        result.CurrentPage.Should().Be(1);
        result.PageSize.Should().Be(5);
        result.Sales.Should().HaveCount(2);
    }

    /// <summary>
    /// Tests that an invalid command (page = 0) fails validation.
    /// </summary>
    [Fact(DisplayName = "Given invalid page number When listing sales Then throws ValidationException")]
    public async Task Handle_InvalidPageNumber_ThrowsValidationException()
    {
        // Given
        var command = new ListSalesCommand { Page = 0, PageSize = 10 };

        // When
        var act = () => _handler.Handle(command, CancellationToken.None);

        // Then
        await act.Should().ThrowAsync<FluentValidation.ValidationException>();
        await _saleRepository.DidNotReceive().GetPagedAsync(Arg.Any<int>(), Arg.Any<int>(), Arg.Any<CancellationToken>());
    }

    /// <summary>
    /// Tests that the repository is called exactly once with the correct page parameters.
    /// </summary>
    [Fact(DisplayName = "Given valid command When listing sales Then calls repository with correct parameters")]
    public async Task Handle_ValidCommand_CallsRepositoryWithCorrectParameters()
    {
        // Given
        var sales = new List<Sale>();
        _saleRepository.GetPagedAsync(2, 15, Arg.Any<CancellationToken>())
            .Returns((sales.AsEnumerable(), 0));
        _mapper.Map<IEnumerable<SaleListItemResult>>(sales)
            .Returns(Enumerable.Empty<SaleListItemResult>());

        var command = new ListSalesCommand { Page = 2, PageSize = 15 };

        // When
        await _handler.Handle(command, CancellationToken.None);

        // Then
        await _saleRepository.Received(1).GetPagedAsync(2, 15, Arg.Any<CancellationToken>());
    }
}
