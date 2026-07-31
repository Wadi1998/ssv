import { useState, useEffect, useCallback } from 'react'
import { quoteService } from '../services/quoteService'

export const useQuotes = () => {
  const [quotes, setQuotes] = useState([])

  useEffect(() => {
    setQuotes(quoteService.getAll())
  }, [])

  const refresh = useCallback(() => {
    setQuotes(quoteService.getAll())
  }, [])

  const createQuote = useCallback((quote) => {
    quoteService.create(quote)
    refresh()
  }, [refresh])

  const deleteQuote = useCallback((id) => {
    quoteService.delete(id)
    refresh()
  }, [refresh])

  const resetQuotes = useCallback(() => {
    quoteService.reset()
    refresh()
  }, [refresh])

  return { quotes, createQuote, deleteQuote, resetQuotes, refresh }
}
