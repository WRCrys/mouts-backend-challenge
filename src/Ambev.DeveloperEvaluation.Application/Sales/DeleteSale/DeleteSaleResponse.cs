namespace Ambev.DeveloperEvaluation.Application.Sales.DeleteSale;

/// <summary>
/// Response returned by <see cref="DeleteSaleHandler"/> after a sale is cancelled.
/// </summary>
public class DeleteSaleResponse
{
    /// <summary>
    /// Gets or sets a value indicating whether the cancellation was successful.
    /// </summary>
    public bool Success { get; set; }
}
