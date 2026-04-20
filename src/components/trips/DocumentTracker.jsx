import React, { useState } from 'react';
import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const DocumentTracker = ({ trip, onUpdate }) => {
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');

  const addDoc = () => {
    if (!name) return;
    const doc = { id: uuidv4(), name, url };
    onUpdate({ documents: [...(trip.documents || []), doc] });
    setName('');
    setUrl('');
  };

  const removeDoc = (id) => {
    onUpdate({ documents: (trip.documents || []).filter(d => d.id !== id) });
  };

  const docs = trip.documents || [];

  return (
    <div>
      <h3 className="text-h3 mb-4">Important Documents</h3>
      
      <div className="flex gap-4 mb-8">
        <input 
          type="text" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          className="glass-input" 
          style={{ flex: 1 }} 
          placeholder="Document Name (e.g. Visa, Flight Tickets)"
        />
        <input 
          type="url" 
          value={url} 
          onChange={e => setUrl(e.target.value)} 
          className="glass-input" 
          style={{ flex: 2 }} 
          placeholder="Cloud Link (Optional, e.g. Google Drive)"
          onKeyDown={e => e.key === 'Enter' && addDoc()}
        />
        <button className="btn btn-primary" onClick={addDoc}><Plus size={20} /></button>
      </div>

      <div className="grid gap-3">
        {docs.map(doc => (
          <div key={doc.id} className="card-list-item flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <span style={{ fontWeight: '600' }}>{doc.name}</span>
              {doc.url && (
                <a href={doc.url} target="_blank" rel="noreferrer" className="text-muted-soft" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <ExternalLink size={16} />
                  <span>Open</span>
                </a>
              )}
            </div>
            <button className="text-danger" style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => removeDoc(doc.id)}>
              <Trash2 size={18} />
            </button>
          </div>
        ))}
        {docs.length === 0 && <div className="text-center text-muted py-4">No documents tracked yet.</div>}
      </div>
    </div>
  );
};
export default DocumentTracker;
