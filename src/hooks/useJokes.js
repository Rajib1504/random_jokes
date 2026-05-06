import { useState, useEffect, useCallback } from "react";
import jokeService from "../services/jokes";

function useJokes(initialLimit = 8) {
  const [jokes, setJokes]           = useState([]);
  const [spotlight, setSpotlight]   = useState(null);
  const [loading, setLoading]       = useState(true);
  const [spotLoading, setSpotLoad]  = useState(true);
  const [error, setError]           = useState(null);
  const [page, setPage]             = useState(1);
  const [limit, setLimit]           = useState(initialLimit);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [shuffling, setShuffling]   = useState(false);

  const fetchJokes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { jokes, totalPages, totalItems } = await jokeService.getJokes(page, limit);
      setJokes(jokes);
      setTotalPages(totalPages);
      setTotalItems(totalItems);
    } catch (e) {
      setError(e?.response?.data?.message || e?.message || "Failed to load jokes.");
    } finally {
      setLoading(false);
    }
  }, [page, limit]);

  const fetchSpotlight = useCallback(async () => {
    setSpotLoad(true);
    try {
      const joke = await jokeService.getRandomJoke();
      setSpotlight(joke);
    } catch (_) { /* non-critical */ }
    finally { setSpotLoad(false); }
  }, []);

  useEffect(() => { fetchJokes(); }, [fetchJokes]);
  useEffect(() => { fetchSpotlight(); }, []); // once on mount

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const goToPage    = (p) => { if (p >= 1 && p <= totalPages) setPage(p); };
  const changeLimit = (n) => { setLimit(Number(n)); setPage(1); };
  const shuffle     = async () => { setShuffling(true); await fetchSpotlight(); setShuffling(false); };

  return {
    jokes, spotlight, loading, spotLoading, shuffling,
    error, page, limit, totalPages, totalItems,
    goToPage, changeLimit, shuffle, retry: fetchJokes,
  };
}

export default useJokes;
