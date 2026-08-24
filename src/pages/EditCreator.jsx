import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../client';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faYoutube, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function EditCreator() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    imageURL: '',
    description: '',
    youtube: '',
    twitter: '',
    instagram: '',
    url: ''
  });

  useEffect(() => {
    async function fetchCreator() {
      const { data, error } = await supabase.from('creators').select('*').eq('id', id).single();
      if (!error && data) {
        setFormData({
          name: data.name || '',
          imageURL: data.imageURL || '',
          description: data.description || '',
          youtube: data.youtube || '',
          twitter: data.twitter || '',
          instagram: data.instagram || '',
          url: data.url || ''
        });
      }
    }
    fetchCreator();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const primaryUrl = formData.youtube
      ? `https://www.youtube.com/@${formData.youtube}`
      : formData.twitter
      ? `https://twitter.com/${formData.twitter}`
      : formData.instagram
      ? `https://instagram.com/${formData.instagram}`
      : formData.url;

    const { error } = await supabase
      .from('creators')
      .update({ ...formData, url: primaryUrl })
      .eq('id', id);

    if (error) {
      alert('Error updating creator: ' + error.message);
    } else {
      navigate('/');
    }
  };

  const handleDelete = async () => {
    const { error } = await supabase
      .from('creators')
      .delete()
      .eq('id', id);

    if (error) {
      alert('Error deleting creator: ' + error.message);
    } else {
      setShowModal(false);
      navigate('/');
    }
  };

  return (
    <div className="form-box">
      <form onSubmit={handleUpdate}>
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

        <div className="form-actions">
          <button type="submit" className="btn-blue">SUBMIT</button>
          <button type="button" className="btn-red" onClick={() => setShowModal(true)}>DELETE</button>
        </div>
      </form>

      {/* Delete Confirmation Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>⚠️ WAIT!!!! ⚠️</h2>
            <p>Are you sure you want to delete {formData.name}???</p>
            <div className="modal-buttons">
              <button type="button" className="btn-blue" onClick={() => setShowModal(false)}>
                NAH, NEVER MIND
              </button>
              <button type="button" className="btn-blue" onClick={handleDelete}>
                YES! TOTALLY SURE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}