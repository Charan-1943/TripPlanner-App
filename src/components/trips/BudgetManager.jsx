import React, { useState } from 'react';
import { Plus, Trash2, DollarSign } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

const BudgetManager = ({ trip, onUpdate }) => {
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Flight');

  const addExpense = () => {
    if (!desc || !amount) return;
    const expense = { id: uuidv4(), desc, amount: parseFloat(amount), category };
    onUpdate({ expenses: [...(trip.expenses || []), expense] });
    setDesc('');
    setAmount('');
  };

  const removeExpense = (id) => {
    onUpdate({ expenses: (trip.expenses || []).filter(e => e.id !== id) });
  };

  const expenses = trip.expenses || [];
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-h3">Budget Tracker</h3>
        <div className="text-h2 text-gradient font-bold">${total.toFixed(2)}</div>
      </div>

      <div className="flex gap-4 mb-8 flex-wrap">
        <select className="glass-input" style={{ width: '140px' }} value={category} onChange={e => setCategory(e.target.value)}>
          <option value="Flight" style={{ color: 'black' }}>Flight</option>
          <option value="Hotel" style={{ color: 'black' }}>Hotel</option>
          <option value="Food" style={{ color: 'black' }}>Food</option>
          <option value="Activities" style={{ color: 'black' }}>Activities</option>
          <option value="Other" style={{ color: 'black' }}>Other</option>
        </select>
        <input 
          type="text" 
          value={desc} 
          onChange={e => setDesc(e.target.value)} 
          className="glass-input" 
          style={{ flex: 2, minWidth: '150px' }} 
          placeholder="Description"
        />
        <input 
          type="number" 
          value={amount} 
          onChange={e => setAmount(e.target.value)} 
          className="glass-input" 
          style={{ flex: 1, minWidth: '100px' }} 
          placeholder="Amount"
        />
        <button className="btn btn-primary" onClick={addExpense}><Plus size={20} /></button>
      </div>

      <div className="grid gap-2">
        {expenses.map(exp => (
          <div key={exp.id} className="card-list-item flex items-center justify-between p-4">
            <div>
              <div style={{ fontWeight: '600', marginBottom: '6px' }}>{exp.desc}</div>
              <div className="text-sm text-muted-soft"><span className="accent-pill">{exp.category}</span></div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-h3 text-gradient">${exp.amount.toFixed(2)}</span>
              <button className="text-danger" style={{ background: 'none', border: 'none', cursor: 'pointer' }} onClick={() => removeExpense(exp.id)}>
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}
        {expenses.length === 0 && <div className="text-center text-muted py-4">No expenses added.</div>}
      </div>
    </div>
  );
};
export default BudgetManager;
