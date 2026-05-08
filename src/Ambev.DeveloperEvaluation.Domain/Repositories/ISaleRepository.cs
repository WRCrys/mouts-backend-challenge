using Ambev.DeveloperEvaluation.Domain.Entities;

namespace Ambev.DeveloperEvaluation.Domain.Repositories;

/// <summary>
/// Repository interface for <see cref="Sale"/> aggregate persistence operations.
/// Follows the Repository pattern to abstract data access from the domain layer.
/// </summary>
public interface ISaleRepository
{
    /// <summary>
    /// Creates a new sale record in the data store.
    /// </summary>
    /// <param name="sale">The sale entity to persist.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The persisted sale with any database-generated values populated.</returns>
    Task<Sale> CreateAsync(Sale sale, CancellationToken cancellationToken = default);

    /// <summary>
    /// Retrieves a sale by its unique identifier, including its line items.
    /// </summary>
    /// <param name="id">The sale's unique identifier.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The sale if found; otherwise <c>null</c>.</returns>
    Task<Sale?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);

    /// <summary>
    /// Updates an existing sale record in the data store.
    /// </summary>
    /// <param name="sale">The sale entity with updated values.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>The updated sale entity.</returns>
    Task<Sale> UpdateAsync(Sale sale, CancellationToken cancellationToken = default);

    /// <summary>
    /// Physically removes a sale record from the data store.
    /// For logical cancellation, use <see cref="Sale.Cancel"/> then <see cref="UpdateAsync"/> instead.
    /// </summary>
    /// <param name="id">The unique identifier of the sale to delete.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns><c>true</c> if the sale was found and deleted; otherwise <c>false</c>.</returns>
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);

    /// <summary>
    /// Retrieves a paginated list of sales ordered by sale date descending.
    /// </summary>
    /// <param name="page">1-based page number.</param>
    /// <param name="pageSize">Number of records per page.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>A tuple containing the sales for the requested page and the total record count.</returns>
    Task<(IEnumerable<Sale> Sales, int TotalCount)> GetPagedAsync(
        int page, int pageSize, CancellationToken cancellationToken = default);
}
