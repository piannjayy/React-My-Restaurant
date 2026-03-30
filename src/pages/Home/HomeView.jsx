import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import './Home.scss';

function HomeView({ loading, error, restaurants, searchQuery, minRating, onSearchChange, onRatingChange }) {
  if (loading) return <div className="loading-state"><h2>Loading amazing places...</h2></div>;
  if (error) return <div className="error-state"><h2>Error: {error}</h2></div>;

  return (
    <div className="home-page page-container">
      <div className="hero-section">
        <div className="hero-content">
          <h1>Find Your Next Meal</h1>
          <p>Explore top-rated restaurants, cafes, and culinary hidden gems near you.</p>
          
          <div className="search-filters">
            <div className="search-bar glass-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
              <input
                type="text"
                placeholder="Search restaurants, cafes..."
                value={searchQuery}
                onChange={onSearchChange}
              />
            </div>
            
            <div className="filter-dropdown glass-card">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
              <select value={minRating} onChange={onRatingChange}>
                <option value="0">All Ratings</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4.8">4.8+ Stars</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="content-section">
        <h2 className="section-title">Popular Spots</h2>
        {restaurants.length === 0 ? (
          <div className="empty-state">No restaurants found matching your criteria.</div>
        ) : (
          <ul className="restaurant-grid">
            {restaurants.map((restaurant) => (
              <li key={restaurant.id} className="restaurant-item glass-card">
                <div className="img-wrapper">
                  <img 
                    src={`https://restaurant-api.dicoding.dev/images/small/${restaurant.pictureId}`} 
                    alt={restaurant.name} 
                    loading="lazy"
                  />
                  <div className="floating-rating">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#eab308" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                    <span>{restaurant.rating}</span>
                  </div>
                </div>
                <div className="card-body">
                  <h3>{restaurant.name}</h3>
                  <div className="meta-info">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                    <p>{restaurant.city}</p>
                  </div>
                  <Link to={`/detail/${restaurant.id}`} className="view-link">
                    <button className="main-btn w-full">View Details</button>
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

HomeView.propTypes = {
  loading: PropTypes.bool.isRequired,
  error: PropTypes.string,
  restaurants: PropTypes.array.isRequired,
  searchQuery: PropTypes.string.isRequired,
  minRating: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onRatingChange: PropTypes.func.isRequired,
};

export default HomeView;
