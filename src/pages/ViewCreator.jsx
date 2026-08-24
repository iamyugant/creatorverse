import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { supabase } from '../client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function ViewCreator() {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase.from('creators').select('*').eq('id', id).single();
      if (!error && data) setCreator(data);
      setLoading(false);
    }
    fetchCreator();
  }, [id]);

  if (loading) return <p style={{ textAlign: 'center' }}>Loading...</p>;
  if (!creator) return <p style={{ textAlign: 'center' }}>Creator not found.</p>;

  return (
    <div className="form-box" style={{ background: '#020617', padding: '2rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)' }}>
      {creator.imageURL && (
        <img
          src={creator.imageURL}
          alt={creator.name}
          style={{ width: '100%', height: '300px', objectFit: 'cover', borderRadius: '6px', marginBottom: '1.5rem' }}
        />
      )}
      <h2 style={{ color: '#4a90e2', textTransform: 'uppercase', marginBottom: '1rem', fontWeight: 800 }}>
        {creator.name}
      </h2>
      <p style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#d1d5db', marginBottom: '1.5rem' }}>
        {creator.description}
      </p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        {creator.youtube && (
          <a href={`https://www.youtube.com/@${creator.youtube}`} target="_blank" rel="noreferrer" className="btn-blue" style={{ padding: '0.5rem 1.25rem' }}>
            <FontAwesomeIcon icon={faYoutube} /> YouTube
          </a>
        )}
        {creator.twitter && (
          <a href={`https://twitter.com/${creator.twitter}`} target="_blank" rel="noreferrer" className="btn-blue" style={{ padding: '0.5rem 1.25rem' }}>
            <FontAwesomeIcon icon={faTwitter} /> Twitter
          </a>
        )}
        {creator.instagram && (
          <a href={`https://instagram.com/${creator.instagram}`} target="_blank" rel="noreferrer" className="btn-blue" style={{ padding: '0.5rem 1.25rem' }}>
            <FontAwesomeIcon icon={faInstagram} /> Instagram
          </a>
        )}
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to={`/edit/${creator.id}`} className="btn-blue" style={{ flex: 1, textAlign: 'center' }}>
          EDIT
        </Link>
        <Link to="/" className="btn-blue" style={{ flex: 1, textAlign: 'center', backgroundColor: '#334155' }}>
          BACK
        </Link>
      </div>
    </div>
  );
}