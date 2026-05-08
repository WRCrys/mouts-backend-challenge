using AutoMapper;
using Ambev.DeveloperEvaluation.Domain.Entities;

namespace Ambev.DeveloperEvaluation.Application.Sales.ListSales;

/// <summary>
/// AutoMapper profile for the ListSales operation.
/// Maps <see cref="Sale"/> domain entities to <see cref="SaleListItemResult"/> summary DTOs.
/// </summary>
public class ListSalesProfile : Profile
{
    /// <summary>
    /// Initializes a new instance of <see cref="ListSalesProfile"/> and configures all mappings.
    /// </summary>
    public ListSalesProfile()
    {
        CreateMap<Sale, SaleListItemResult>()
            .ForMember(dest => dest.ItemCount, opt => opt.MapFrom(src => src.Items.Count));
    }
}
