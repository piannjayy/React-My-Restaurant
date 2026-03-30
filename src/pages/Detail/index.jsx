import { useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRestaurantDetail, clearDetail } from '../../store/slices/detailSlice';
import DetailView from './DetailView';

export default function DetailContainer() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // Mengambil state langsung dari Redux dibandingkan dengan state lokal useReducer
  const { data, loading, error } = useSelector((state) => state.detail);

  useEffect(() => {
    dispatch(fetchRestaurantDetail(id)); // Mengganti dispatch lokal jadi dispatch Thunk Redux Toolkit

    return () => {
      dispatch(clearDetail());
    };
  }, [dispatch, id]);

  const handleBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return (
    <DetailView 
      loading={loading}
      error={error}
      restaurant={data}
      onBack={handleBack}
    />
  );
}
