import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const ItineraryBuilder = ({ trip, onUpdate }) => {
  const [newItem, setNewItem] = useState('');
  const [day, setDay] = useState('Day 1');

  const addItem = () => {
    if (!newItem.trim()) return;
    const item = { id: uuidv4(), day, task: newItem, completed: false };
    onUpdate({ itinerary: [...(trip.itinerary || []), item] });
    setNewItem('');
  };

  const removeItem = (itemId) => {
    onUpdate({ itinerary: (trip.itinerary || []).filter(i => i.id !== itemId) });
  };

  const toggleItem = (itemId) => {
    const updated = (trip.itinerary || []).map(i => i.id === itemId ? { ...i, completed: !i.completed } : i);
    onUpdate({ itinerary: updated });
  };

  const grouped = (trip.itinerary || []).reduce((acc, curr) => {
    if (!acc[curr.day]) acc[curr.day] = [];
    acc[curr.day].push(curr);
    return acc;
  }, {});

  return (
    <div>
      <h3 className="text-h3 mb-4">Itinerary</h3>
      <div className="flex gap-4 mb-6">
        <input 
          type="text" 
          value={day} 
          onChange={e => setDay(e.target.value)} 
          className="glass-input" 
          style={{ width: '120px' }} 
          placeholder="e.g. Day 1"
        />
        <input 
          type="text" 
          value={newItem} 
          onChange={e => setNewItem(e.target.value)} 
          className="glass-input" 
          style={{ flex: 1 }} 
          placeholder="Activity or place to visit..."
          onKeyDown={e => e.key === 'Enter' && addItem()}
        />
        <button className="btn btn-primary" onClick={addItem}><Plus size={20} /></button>
      </div>

      <div className="grid gap-6">
        {Object.keys(grouped).sort().map(d => (
          <div key={d}>
            <h4 className="text-h3 text-muted mb-2">{d}</h4>
            <div className="grid gap-2">
              {grouped[d].map(item => (
                <div key={item.id} className="card-list-item flex items-center justify-between p-3">
                  <div className="flex items-center gap-3">
                    <input 
                      type="checkbox" 
                      checked={item.completed} 
                      onChange={() => toggleItem(item.id)}
                      style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                    />
                    <span style={{ textDecoration: item.completed ? 'line-through' : 'none', color: item.completed ? 'rgba(247, 244, 239, 0.65)' : 'var(--text-main)' }}>
                      {item.task}
                    </span>
                  </div>
                  <button className="text-danger" style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => removeItem(item.id)}>
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
        {(!trip.itinerary || trip.itinerary.length === 0) && (
          <div className="text-center text-muted py-8">No activities added yet.</div>
        )}
      </div>
    </div>
  );
};
export default ItineraryBuilder;
