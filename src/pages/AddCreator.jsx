import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function AddCreator() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    imageURL: '',
    description: '',
    youtube: '',
    twitter: '',
    instagram: '',
    url: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const primaryUrl = formData.youtube
      ? `https://www.youtube.com/@${formData.youtube}`
      : formData.twitter
      ? `https://twitter.com/${formData.twitter}`
      : formData.instagram
      ? `https://instagram.com/${formData.instagram}`
      : 'https://youtube.com';

    const { error } = await supabase.from('creators').insert([{ ...formData, url: primaryUrl }]);
    if (error) alert('Error creating creator: ' + error.message);
    else navigate('/');
  };

  return (
    <div className="form-box">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input className="form-input" type="text" name="name" required value={formData.name} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Image</label>
          <span className="form-caption">Provide a link to an image of your creator. Be sure to include the http://</span>
          <input className="form-input" type="url" name="imageURL" value={formData.imageURL} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Description</label>
          <span className="form-caption">Provide a description of the creator. Who are they? What makes them interesting?</span>
          <textarea className="form-textarea" name="description" rows="4" required value={formData.description} onChange={handleChange} />
        </div>

        <div className="form-subtitle">SOCIAL MEDIA LINKS</div>
        <span className="form-caption">Provide at least one of the creator's social media links.</span>

        <div className="form-group">
          <label className="form-label"><FontAwesomeIcon icon={faYoutube} /> YouTube</label>
          <span className="form-caption">The creator's YouTube handle (without the @)</span>
          <input className="form-input" type="text" name="youtube" value={formData.youtube} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label"><FontAwesomeIcon icon={faTwitter} /> Twitter</label>
          <span className="form-caption">The creator's Twitter handle (without the @)</span>
          <input className="form-input" type="text" name="twitter" value={formData.twitter} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label"><FontAwesomeIcon icon={faInstagram} /> Instagram</label>
          <span className="form-caption">The creator's Instagram handle (without the @)</span>
          <input className="form-input" type="text" name="instagram" value={formData.instagram} onChange={handleChange} />
        </div>

        <button type="submit" className="btn-blue" style={{ width: '100%', marginTop: '1rem' }}>
          SUBMIT
        </button>
      </form>
    </div>
  );
}