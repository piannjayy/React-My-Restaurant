import { useEffect, useReducer, useMemo, useCallback } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";
import HomeView from "./HomeView";

const initialState = {
  data: [],
  loading: false,
  error: null,
};

function restaurantReducer(state, action) {
  switch (action.type) {
    case "FETCH_INIT":
      return { ...state, loading: true, error: null };
    case "FETCH_SUCCESS":
      return { ...state, loading: false, data: action.payload };
    case "FETCH_FAILURE":
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export default function HomeContainer() {
  const [state, dispatch] = useReducer(restaurantReducer, initialState);

  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";
  const minRating = searchParams.get("minRating") || "0";

  useEffect(() => {
    const fetchRestaurants = async () => {
      dispatch({ type: "FETCH_INIT" });
      try {
        const response = await axios.get(
          "https://restaurant-api.dicoding.dev/list",
        );
        dispatch({ type: "FETCH_SUCCESS", payload: response.data.restaurants });
      } catch (err) {
        dispatch({ type: "FETCH_FAILURE", payload: err.message });
      }
    };
    fetchRestaurants();
  }, []);

  const handleSearchChange = useCallback(
    (event) => {
      const value = event.target.value;
      const currentParams = Object.fromEntries(searchParams.entries());
      if (value) {
        setSearchParams({ ...currentParams, search: value });
      } else {
        delete currentParams.search;
        setSearchParams(currentParams);
      }
    },
    [searchParams, setSearchParams],
  );

  const handleRatingChange = useCallback(
    (event) => {
      const value = event.target.value;
      const currentParams = Object.fromEntries(searchParams.entries());
      if (value && value !== "0") {
        setSearchParams({ ...currentParams, minRating: value });
      } else {
        delete currentParams.minRating;
        setSearchParams(currentParams);
      }
    },
    [searchParams, setSearchParams],
  );

  const filteredRestaurants = useMemo(() => {
    return state.data.filter((restaurant) => {
      const matchesSearch = restaurant.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRating = restaurant.rating >= parseFloat(minRating);
      return matchesSearch && matchesRating;
    });
  }, [state.data, searchQuery, minRating]);

  return (
    <HomeView
      loading={state.loading}
      error={state.error}
      restaurants={filteredRestaurants}
      searchQuery={searchQuery}
      minRating={minRating}
      onSearchChange={handleSearchChange}
      onRatingChange={handleRatingChange}
    />
  );
}
