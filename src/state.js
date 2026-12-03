function normalizePresentationState(data = {}) {
  const blankMode = String(data.blankMode || '').toLowerCase()

  return {
    currentPage: Number(data.currentPage) || 1,
    totalPages: Number(data.totalPages) || 1,
    blackout: data.blackout !== undefined ? Boolean(data.blackout) : blankMode === 'blackout',
    whiteout: data.whiteout !== undefined ? Boolean(data.whiteout) : blankMode === 'whiteout',
    status: data.status || 'Connected',
  }
}

module.exports = { normalizePresentationState }
