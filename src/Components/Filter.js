import React from "react";

const Filter =({ filterCategory,onFilterChange})=>{
    return(
        <div className="filter">
            <label htmlFor="filtet-category">Filter by Category:</label>
            <select
            id="filter-category"
            value={filterCategory}
            onChange={(e) => onFilterChange(e.target.value)}
            >
                <option value= "all">All</option>
                  <option value= "food">Food</option>
                    <option value= "transport">Transport</option>
                      <option value= "entertainment">Entertainment</option>
                        <option value= "others">Others</option>
            </select>
        </div>
    );
};
export default Filter;