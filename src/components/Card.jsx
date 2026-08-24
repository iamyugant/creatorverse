import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faInfo, faPen, faLink } from '@fortawesome/free-solid-svg-icons';

export default function Card({ id, name, url, description, imageURL, youtube, twitter, instagram }) {
  const fallback = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800';

  return (
    <div className="creator-card" style={{ backgroundImage: `url(${imageURL || fallback})` }}>
      <div className="card-content">
        <div className="card-top-bar">
          <h3 className="card-name">{name}</h3>
          <div className="card-action-icons">
            <Link to={`/creator/${id}`} className="pill-icon" title="View details">
              <FontAwesomeIcon icon={faInfo} />
            </Link>
            <Link to={`/edit/${id}`} className="pill-icon" title="Edit creator">
              <FontAwesomeIcon icon={faPen} />
            </Link>
          </div>
        </div>

        <div className="card-social-icons">
          {youtube && (
            <a href={`https://www.youtube.com/@${youtube}`} target="_blank" rel="noreferrer" className="social-icon-link">
              <FontAwesomeIcon icon={faYoutube} />
            </a>
          )}
          {twitter && (
            <a href={`https://twitter.com/${twitter}`} target="_blank" rel="noreferrer" className="social-icon-link">
              <FontAwesomeIcon icon={faTwitter} />
            </a>
          )}
          {instagram && (
            <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noreferrer" className="social-icon-link">
              <FontAwesomeIcon icon={faInstagram} />
            </a>
          )}
          {!youtube && !twitter && !instagram && url && (
            <a href={url} target="_blank" rel="noreferrer" className="social-icon-link">
              <FontAwesomeIcon icon={faLink} />
            </a>
          )}
        </div>

        <p className="card-desc">{description}</p>
      </div>
    </div>
  );
}