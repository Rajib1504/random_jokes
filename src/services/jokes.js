import api from "./api";

const jokeService = {
  /**
   * Fetch a paginated list of jokes.
   * @returns {{ jokes, totalPages, totalItems }}
   */
  async getJokes(page = 1, limit = 10) {
    const { data } = await api.get("/", { params: { page, limit } });
    if (data.success) {
      const { data: jokes, totalPages, totalItems } = data.data;
      return { jokes, totalPages, totalItems };
    }
    return { jokes: [], totalPages: 0, totalItems: 0 };
  },

  /**
   * Fetch a single random joke for the spotlight.
   */
  async getRandomJoke() {
    const randomPage = Math.ceil(Math.random() * 280);
    const { data } = await api.get("/", { params: { page: randomPage, limit: 1 } });
    if (data.success && data.data.data.length > 0) {
      return data.data.data[0];
    }
    return null;
  },
};

export default jokeService;
