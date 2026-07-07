const Pagination = ({
  currentPage,
  totalPages,
  setCurrentPage,
}) => {
  return (
    <div className="um-pagination">

      <button
        className="um-page-btn"
        disabled={currentPage === 1}
        onClick={() => setCurrentPage(currentPage - 1)}
      >
        ← Previous
      </button>

      <span className="um-page-info">
        Page {currentPage} of {totalPages}
      </span>

      <button
        className="um-page-btn"
        disabled={currentPage === totalPages}
        onClick={() => setCurrentPage(currentPage + 1)}
      >
        Next →
      </button>

    </div>
  );
};

export default Pagination;