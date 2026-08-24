import { useState, useEffect } from 'react';
import { supabase } from '../client';
import Card from '../components/Card';

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCreators() {
      setLoading(true);
      const { data, error } = await supabase
        .from('creators')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) console.error('Error fetching creators:', error);
      else setCreators(data || []);
      setLoading(false);
    }
    fetchCreators();
  }, []);

  if (loading) return <h2 style={{ textAlign: 'center', color: '#fff', marginTop: '3rem' }}>Loading Creators...</h2>;

  if (creators.length === 0) {
    return (
      <div style={{ textAlign: 'center', marginTop: '3rem', color: '#fff' }}>
        <h2>No Creators Yet 😔</h2>
        <p>Click "ADD A CREATOR" above to start building your universe.</p>
      </div>
    );
  }

  return (
    <div className="creators-grid">
      {creators.map((c) => (
        <Card
          key={c.id}
          id={c.id}
          name={c.name}
          url={c.url}
          description={c.description}
          imageURL={c.imageURL}
          youtube={c.youtube}
          twitter={c.twitter}
          instagram={c.instagram}
        />
      ))}
    </div>
  );
}