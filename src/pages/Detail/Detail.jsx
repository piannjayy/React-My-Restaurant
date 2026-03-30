import { useEffect, useReducer, useCallback } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import DetailView from "./DetailView";

const initialState = {
  data: null,
  loading: false,
  error: null,
};

function detailReducer(state, action) {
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

export default function DetailContainer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(detailReducer, initialState);

  useEffect(() => {
    const fetchDetail = async () => {
      dispatch({ type: "FETCH_INIT" });
      try {
        const response = await axios.get(
          `https://restaurant-api.dicoding.dev/detail/${id}`,
        );
        dispatch({ type: "FETCH_SUCCESS", payload: response.data.restaurant });
      } catch (err) {
        dispatch({ type: "FETCH_FAILURE", payload: err.message });
      }
    };
    fetchDetail();
  }, [id]);

  const handleBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return (
    <DetailView
      loading={state.loading}
      error={state.error}
      restaurant={state.data}
      onBack={handleBack}
    />
  );
}
