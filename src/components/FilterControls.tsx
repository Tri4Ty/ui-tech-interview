import React, { useState } from 'react';

const FilterControls = () => {
  const [filter, setFilter] = useState('');

  return (
    <div>
      <input
        type="text"
        placeholder="Filter by user..."
        value={filter}
        onChange={() => {}}
      />
      <button>Apply Filter</button>
    </div>
  );
};

export default FilterControls;
