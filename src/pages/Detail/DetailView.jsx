import PropTypes from 'prop-types';
import './Detail.scss';

function DetailView({ loading, error, restaurant, onBack }) {
  if (loading) return <div className="loading-state"><h2>Loading details...</h2></div>;
  if (error) return <div className="error-state"><h2>Error: {error}</h2></div>;
  if (!restaurant) return null;

  return (
    <div className="detail-page page-container">
      <div className="detail-top-bar">
        <button className="back-btn glass-card" onClick={onBack}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
          Back to List
        </button>
      </div>

      <div className="detail-content glass-card">
        <div className="detail-image-wrapper">
          <img
            src={`https://restaurant-api.dicoding.dev/images/large/${restaurant.pictureId}`}
            alt={restaurant.name}
            className="main-image"
          />
        </div>
        
        <div className="detail-info">
          <h1>{restaurant.name}</h1>
          <div className="meta-badges">
            <div className="badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              <span>{restaurant.city}</span>
            </div>
            <div className="badge rating-badge">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>{restaurant.rating}</span>
            </div>
          </div>
          
          <div className="description-section">
            <h3>About</h3>
            <p className="description">{restaurant.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

DetailView.propTypes = {
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  restaurant: PropTypes.object,
  onBack: PropTypes.func.isRequired,
};

export default DetailView;
